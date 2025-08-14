import { Request, Response } from "express";

import { logSchema } from "../utils/log.schema.js";
import { addLog, getLogs } from "../services/logService.js";

async function createLog(req : Request, res : Response) {
  const parseResult = logSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json({
      error: "Invalid log schema",
      details: JSON.parse(parseResult.error.message)
    });
  }

  try {
    const log = await addLog(parseResult.data);
    return res.status(201).json(log);
  } catch (err : any) {
    return res.status(500).json({ error: "Failed to save log", details: err.message });
  }
}

async function listLogs(req : Request, res : Response) {
  try {
    const logs = await getLogs(req.query);
    return res.status(200).json(logs);
  } catch (err : any)  {
    return res.status(500).json({ error: "Failed to fetch logs", details: err.message });
  }
}

export { createLog, listLogs };