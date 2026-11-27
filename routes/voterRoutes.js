import express from "express";
import { createVoter, getVoters } from "../controllers/voterController.js";

const router = express.Router();

router.get("/", getVoters);
router.post("/", createVoter);

export default router;
