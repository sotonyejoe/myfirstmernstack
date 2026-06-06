import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 5, // 5 requests per IP

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    error: "Too many requests 🚫 Try again later",
  },
});

export default limiter;