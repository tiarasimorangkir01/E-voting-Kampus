import express from "express";
import { castVote, getResults } from "../controllers/voteController.js";

const router = express.Router();

router.post("/", castVote);
router.get("/results", getResults);

export default router;
