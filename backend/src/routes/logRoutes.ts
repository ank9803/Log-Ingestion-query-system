// routes/logRoutes.js
import express from "express";
import { createLog, listLogs } from "../controller/logcontroller.js";

const router = express.Router();

router.post("/logs", createLog);
router.get("/logs", listLogs);

export default router;
