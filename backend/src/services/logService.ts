// services/logService.js
import { readDB, writeDB } from "../utils/db.js";
import { logType } from "../utils/log.schema.js";
import { LogFilters } from "../utils/types.js";

async function addLog(logEntry : logType) {
  const logs = await readDB();
  logs.push(logEntry);
  writeDB(logs);
  return logEntry;
}

async function getLogs(filters :LogFilters) {
  let logs = await readDB() as logType[];

  logs = logs.filter(log => {
    return (!filters.level || (filters.level).split(",").includes(log.level)) &&
           (!filters.message || log.message.toLowerCase().includes(filters.message.toLowerCase())) &&
           (!filters.resourceId || log.resourceId === filters.resourceId) &&
           (!filters.traceId || log.traceId === filters.traceId) &&
           (!filters.spanId || log.spanId === filters.spanId) &&
           (!filters.commit || log.commit === filters.commit) &&
           (!filters.timestamp_start || new Date(log.timestamp) >= new Date(filters.timestamp_start)) &&
           (!filters.timestamp_end || new Date(log.timestamp) <= new Date(filters.timestamp_end));
  });

  logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  const page = filters.page ? Number(filters.page) : 1;
  const limit = filters.limit ? Number(filters.limit) : 20;
  const start = (page - 1) * limit;
  const paginatedLogs = logs.slice(start, start + limit);
  return paginatedLogs;
}

export { addLog, getLogs };
