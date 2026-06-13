import express from "express";
import * as noteController from "../controller/noteController.js";
import { createNoteLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/",createNoteLimiter, noteController.createNote);
router.get("/", noteController.getNotes);
router.get("/:id", noteController.getNote);
router.put("/:id", noteController.updateNote);
router.delete("/:id", noteController.deleteNote);

export default router;