import express from "express";
import { installDatabase } from "../controllers/installController.js";

const router = express.Router();

// GET /install
router.get("/install", installDatabase);

export default router;