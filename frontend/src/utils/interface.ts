import type { LogEntry, LogFilters } from "@/types/logs";

export interface LogViewProps {
  logs: LogEntry[];
  loading : boolean;
  onFiltersChange : React.Dispatch<React.SetStateAction<LogFilters>>
  onLoadingChange : (a :boolean) => void
}

export interface LogFiltersInterface {
  level?: string;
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