export interface LogEntry {
  timestamp: Date
  level: "error" | "warn" | "info" | "debug"
  message: string
  resourceId: string
  service?: string
  commit?: string
  traceId?: string,
  spanId?:string,
  metadata?: Record<string,string>
}

export interface LogFilters {
  search: string
  levels: string[]
  resourceId: string
  startDate: string
  endDate: string
  page: number,
  limit: number
}
