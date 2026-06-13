import rateLimit from "express-rate-limit";

export const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10, // 10 requests per IP

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    error: "Too many requests 🚫 Try again later",
  },
});

export const createNoteLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: {
    error: "Too many note creation attempts",
  },
});

