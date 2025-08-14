// utils/logSchema.js
import { z } from "zod";

export const logSchema = z.object({
  level: z.enum(["error", "warn", "info", "debug"]),
  message: z.string(),
  resourceId: z.string(),
  timestamp: z.iso.datetime(),
  traceId: z.string(),
  spanId: z.string(),
  commit: z.string(),
  metadata: z.record(z.string(), z.any()) // allows arbitrary key-value pairs
});

export  type logType = z.infer<typeof logSchema>;

