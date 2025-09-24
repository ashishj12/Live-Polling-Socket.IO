import express from "express";
import { authenticateToken } from "../middleware/auth.middleware.js";
import {
  createPoll,
  deletePoll,
  getPollById,
  getPolls,
  updatePoll,
} from "../controllers/poll.controller.js";

const router = express.Router();

//crud routes
router.post("/create-poll", authenticateToken, createPoll);
router.get("/", authenticateToken, getPolls);
router.get("/:id", authenticateToken, getPollById);
router.put("/:id", authenticateToken, updatePoll);
router.delete("/:id", authenticateToken, deletePoll);

//real time routes
// router.get("/:id/results", authenticateToken, getLiveResults);
// router.post("/:id/next", authenticateToken, askNextQuestion);

export default router;
