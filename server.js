require("dotenv").config();

const crypto = require("node:crypto");
const path = require("node:path");
const express = require("express");
const Iron = require("@hapi/iron");
const { google } = require("googleapis");

const app = express();
const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || (process.env.NODE_ENV === "production" ? "0.0.0.0" : "127.0.0.1");
const appBaseUrl = (process.env.APP_BASE_URL || "http://localhost:3000").replace(/\/+$/, "");
const cookieName = "datavex_youtube";
const cookieLifetimeMs = 30 * 24 * 60 * 60 * 1000;
const cookieLifetimeSeconds = cookieLifetimeMs / 1000;
const oauthStateLifetimeMs = 10 * 60 * 1000;
const sessionSecret = process.env.DATAVEX_SESSION_SECRET || "";
const clientId = process.env.GOOGLE_CLIENT_ID || "";
const clientSecret = process.env.GOOGLE_CLIENT_SECRET || "";
const oauthScopes = [
  "https://www.googleapis.com/auth/youtube.readonly",
  "https://www.googleapis.com/auth/youtube.force-ssl"
];

let baseUrl;
try {
  baseUrl = new URL(appBaseUrl);
} catch (error) {
  throw new Error("APP_BASE_URL must be a valid absolute URL.");
}

if (baseUrl.protocol !== "https:" && baseUrl.hostname !== "localhost" && baseUrl.hostname !== "127.0.0.1") {
  throw new Error("APP_BASE_URL must use HTTPS except for localhost development.");
}
if (process.env.NODE_ENV === "production" && baseUrl.protocol !== "https:") {
  throw new Error("Production requires an HTTPS APP_BASE_URL.");
}
if (sessionSecret && sessionSecret.length < 32) {
  throw new Error("DATAVEX_SESSION_SECRET must be at least 32 characters.");
}

const configured = Boolean(clientId && clientSecret && sessionSecret.length >= 32);
const ironOptions = { ...Iron.defaults, ttl: cookieLifetimeMs };
const allowedAssets = new Set([
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "icon.svg",
  "sw.js",
  "YOUTUBE_SETUP.md",
  "README.md"
]);

app.disable("x-powered-by");
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'");
  res.setHeader("Cache-Control", "no-store");
  next();
});
app.use(express.json({ limit: "10kb" }));

function getOAuthClient() {
  if (!configured) return null;
  return new google.auth.OAuth2(
    clientId,
    clientSecret,
    `${appBaseUrl}/api/youtube/callback`
  );
}

function findSessionCookie(req) {
  const cookies = (req.headers.cookie || "").split(";");
  const entry = cookies.map((cookie) => cookie.trim()).find((cookie) => cookie.startsWith(`${cookieName}=`));
  if (!entry) return null;
  try {
    return decodeURIComponent(entry.slice(cookieName.length + 1));
  } catch {
    return null;
  }
}

async function readSession(req) {
  const sealed = findSessionCookie(req);
  if (!sealed || !sessionSecret) return null;
  try {
    const value = await Iron.unseal(sealed, sessionSecret, ironOptions);
    if (!value || typeof value !== "object") return null;
    return value;
  } catch {
    return null;
  }
}

async function writeSessionCookie(res, value) {
  const sealed = await Iron.seal(value, sessionSecret, ironOptions);
  if (Buffer.byteLength(sealed) > 3600) {
    throw new Error("Encrypted session is too large to store safely in a browser cookie.");
  }
  const secure = baseUrl.protocol === "https:" ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${cookieName}=${encodeURIComponent(sealed)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${cookieLifetimeSeconds}${secure}`
  );
}

function clearSessionCookie(res) {
  const secure = baseUrl.protocol === "https:" ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${cookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`
  );
}

function rejectCrossOrigin(req, res, next) {
  const requestOrigin = req.get("origin");
  if (requestOrigin && requestOrigin !== baseUrl.origin) {
    res.status(403).json({ error: "Cross-origin request rejected." });
    return;
  }
  if (req.get("sec-fetch-site") === "cross-site") {
    res.status(403).json({ error: "Cross-origin request rejected." });
    return;
  }
  next();
}

function safeChannel(channel) {
  return {
    id: channel.id,
    title: channel.snippet?.title || "YouTube kanalı",
    thumbnail: channel.snippet?.thumbnails?.default?.url || ""
  };
}

function safeTokens(tokens, previousTokens = {}) {
  return {
    access_token: tokens.access_token || previousTokens.access_token || "",
    refresh_token: tokens.refresh_token || previousTokens.refresh_token || "",
    scope: tokens.scope || previousTokens.scope || "",
    token_type: tokens.token_type || previousTokens.token_type || "Bearer",
    expiry_date: tokens.expiry_date || previousTokens.expiry_date || 0
  };
}

function cookieErrorRedirect(res, status) {
  res.redirect(`${appBaseUrl}/?youtube=${encodeURIComponent(status)}`);
}

app.get("/api/youtube/status", async (req, res) => {
  const session = await readSession(req);
  const channels = Array.isArray(session?.channels) ? session.channels : [];
  res.json({
    configured,
    connected: Boolean(session?.tokens?.refresh_token || session?.tokens?.access_token),
    channels
  });
});

app.get("/api/youtube/connect", rejectCrossOrigin, async (req, res) => {
  if (!configured) {
    res.status(503).json({
      error: "Google OAuth is not configured. Follow YOUTUBE_SETUP.md and set the local .env values."
    });
    return;
  }
  const oauth = getOAuthClient();
  const current = await readSession(req);
  const state = crypto.randomBytes(32).toString("base64url");
  try {
    await writeSessionCookie(res, {
      ...current,
      state,
      stateIssuedAt: Date.now()
    });
  } catch (error) {
    console.error("Could not create OAuth session:", error.message);
    res.status(500).json({ error: "Could not start a secure YouTube connection." });
    return;
  }

  const authorizationUrl = oauth.generateAuthUrl({
    access_type: "offline",
    include_granted_scopes: true,
    prompt: "consent select_account",
    scope: oauthScopes,
    state
  });
  res.redirect(authorizationUrl);
});

app.get("/api/youtube/callback", async (req, res) => {
  if (!configured) {
    cookieErrorRedirect(res, "setup_required");
    return;
  }
  if (req.query.error) {
    clearSessionCookie(res);
    cookieErrorRedirect(res, "denied");
    return;
  }

  const session = await readSession(req);
  const returnedState = typeof req.query.state === "string" ? req.query.state : "";
  const expectedState = typeof session?.state === "string" ? session.state : "";
  const stateMatches = returnedState.length === expectedState.length
    && returnedState.length > 0
    && crypto.timingSafeEqual(Buffer.from(returnedState), Buffer.from(expectedState));
  const stateIsRecent = Date.now() - Number(session?.stateIssuedAt) <= oauthStateLifetimeMs;

  if (!stateMatches || !stateIsRecent || typeof req.query.code !== "string") {
    clearSessionCookie(res);
    cookieErrorRedirect(res, "state_error");
    return;
  }

  try {
    const oauth = getOAuthClient();
    const { tokens } = await oauth.getToken(req.query.code);
    const updatedTokens = safeTokens(tokens, session.tokens || {});
    if (!updatedTokens.access_token) {
      throw new Error("Google did not return an access token.");
    }
    oauth.setCredentials(updatedTokens);
    const youtube = google.youtube({ version: "v3", auth: oauth });
    const { data } = await youtube.channels.list({
      part: ["id", "snippet"],
      mine: true,
      maxResults: 50
    });
    const channels = (data.items || [])
      .filter((channel) => typeof channel.id === "string")
      .map(safeChannel);

    await writeSessionCookie(res, {
      tokens: updatedTokens,
      channels,
      connectedAt: Date.now()
    });
    cookieErrorRedirect(res, channels.length ? "connected" : "no_channel");
  } catch (error) {
    console.error("YouTube OAuth callback failed:", error.message);
    clearSessionCookie(res);
    cookieErrorRedirect(res, "connect_error");
  }
});

app.get("/api/youtube/comments", async (req, res) => {
  if (!configured) {
    res.status(503).json({ error: "YouTube OAuth is not configured yet." });
    return;
  }
  const session = await readSession(req);
  if (!session?.tokens || !Array.isArray(session.channels) || session.channels.length === 0) {
    res.status(401).json({ error: "Connect a YouTube account first." });
    return;
  }
  const requestedChannelId = typeof req.query.channelId === "string" ? req.query.channelId : "";
  const channel = session.channels.find((item) => item.id === requestedChannelId) || session.channels[0];
  if (requestedChannelId && !session.channels.some((item) => item.id === requestedChannelId)) {
    res.status(403).json({ error: "The requested channel is not connected to this session." });
    return;
  }

  const oauth = getOAuthClient();
  oauth.setCredentials(session.tokens);
  let tokenUpdate = Promise.resolve();
  oauth.on("tokens", (tokens) => {
    const nextSession = {
      ...session,
      tokens: safeTokens(tokens, session.tokens)
    };
    tokenUpdate = writeSessionCookie(res, nextSession).catch((error) => {
      console.error("Could not refresh the encrypted YouTube session:", error.message);
    });
  });

  try {
    const youtube = google.youtube({ version: "v3", auth: oauth });
    const { data } = await youtube.commentThreads.list({
      allThreadsRelatedToChannelId: channel.id,
      maxResults: 50,
      order: "time",
      part: ["snippet"],
      textFormat: "plainText"
    });
    await tokenUpdate;
    const comments = (data.items || []).map((thread) => {
      const comment = thread.snippet?.topLevelComment;
      const snippet = comment?.snippet;
      if (!comment?.id || !snippet?.textDisplay) return null;
      return {
        id: comment.id,
        platform: "youtube",
        author: snippet.authorDisplayName || "YouTube kullanıcısı",
        text: snippet.textDisplay,
        createdAt: Date.parse(snippet.publishedAt) || Date.now(),
        channelId: channel.id,
        videoId: snippet.videoId || ""
      };
    }).filter(Boolean);

    res.json({
      channel,
      comments,
      fetchedAt: new Date().toISOString(),
      limited: comments.length === 50
    });
  } catch (error) {
    console.error("YouTube comments request failed:", error.message);
    const status = Number(error.code || error.response?.status) || 502;
    const message = status === 401
      ? "YouTube authorization expired. Disconnect and connect the account again."
      : status === 403
        ? "YouTube denied comment access. Check API permissions and whether comments are enabled."
        : "YouTube comments could not be loaded.";
    res.status(status >= 400 && status < 600 ? status : 502).json({ error: message });
  }
});

app.post("/api/youtube/disconnect", (req, res, next) => {
  const requestOrigin = req.get("origin");
  if (!requestOrigin || requestOrigin !== baseUrl.origin) {
    res.status(403).json({ error: "A same-origin request is required." });
    return;
  }
  next();
}, async (req, res) => {
  const session = await readSession(req);
  let revocationWarning = false;
  const token = session?.tokens?.refresh_token || session?.tokens?.access_token;
  if (configured && token) {
    try {
      await getOAuthClient().revokeToken(token);
    } catch (error) {
      console.error("Google token revocation failed:", error.message);
      revocationWarning = true;
    }
  }
  clearSessionCookie(res);
  res.json({ connected: false, revocationWarning });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/assets/datavex-logo.jpeg", (req, res) => {
  res.sendFile(path.join(__dirname, "assets", "datavex-logo.jpeg"));
});

app.get("/download/project-document", (req, res, next) => {
  res.download(
    path.join(__dirname, "DATAVEX-Proje-Aciklama.docx"),
    "DATAVEX-Proje-Aciklama.docx",
    (error) => {
      if (error) next(error);
    }
  );
});

app.get("/:asset", (req, res, next) => {
  if (!allowedAssets.has(req.params.asset)) {
    next();
    return;
  }
  res.sendFile(path.join(__dirname, req.params.asset));
});

app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    res.status(404).json({ error: "API endpoint not found." });
    return;
  }
  res.status(404).send("Not found");
});

app.listen(port, host, () => {
  console.log(`DATAVEX is running at ${appBaseUrl}`);
  if (!configured) {
    console.log("YouTube OAuth is waiting for Google credentials in .env. See YOUTUBE_SETUP.md.");
  }
});
