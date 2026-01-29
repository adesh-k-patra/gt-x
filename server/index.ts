import express, { type Request, Response, NextFunction } from "express"
import session from "express-session"
import { registerRoutes } from "./routes"
import { setupVite, serveStatic, log } from "./vite"
import {
  securityHeaders,
  securityLogger,
  secureSession,
  sanitizeQueryParams,
} from "./middleware/security"

const app = express()

// Trust proxy for proper IP detection
app.set("trust proxy", 1)

// Security middleware
app.use(securityHeaders)
app.use(securityLogger)

// Enforce session secret in production
if (process.env.NODE_ENV === "production" && !process.env.SESSION_SECRET) {
  throw new Error(
    "SESSION_SECRET environment variable is required in production",
  )
}

const sessionSecret =
  process.env.SESSION_SECRET ||
  (process.env.NODE_ENV === "development"
    ? "dev-secret-key-not-for-production-" + Math.random().toString(36)
    : undefined)

if (!sessionSecret) {
  throw new Error("SESSION_SECRET must be set")
}

// Session configuration
app.use(
  session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    name: "gtpay.sid",
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 30 * 60 * 1000, // 30 minutes
      sameSite: "strict",
    },
  }),
)

app.use(secureSession)
app.use(sanitizeQueryParams)

// Body parsing with size limits
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: false, limit: "10mb" }))

app.use((req, res, next) => {
  const start = Date.now()
  const path = req.path
  let capturedJsonResponse: Record<string, any> | undefined = undefined

  const originalResJson = res.json
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson
    return originalResJson.apply(res, [bodyJson, ...args])
  }

  res.on("finish", () => {
    const duration = Date.now() - start
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…"
      }

      log(logLine)
    }
  })

  next()
})

;(async () => {
  const server = await registerRoutes(app)

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500
    const message = err.message || "Internal Server Error"

    res.status(status).json({ message })
    throw err
  })

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server)
  } else {
    serveStatic(app)
  }

  // ALWAYS serve the app on port 5000
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = 5008
  server.listen(
    {
      port,
      host: "0.0.0.0",
      reusePort: true,
    },
    () => {
      log(`serving on port ${port}`)
    },
  )
})()
