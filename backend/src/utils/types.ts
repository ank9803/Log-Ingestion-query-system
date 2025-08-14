export interface LogFilters {
  level?: "error" | "warn" | "info" | "debug";
  message?: string;
  resourceId?: string;
  timestamp_start?: string; // ISO 8601
  timestamp_end?: string;   // ISO 8601
  traceId?: string;
  spanId?: string;
  commit?: string;
  page?: string;
  limit?:string;
}