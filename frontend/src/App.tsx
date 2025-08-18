
"use client"

import { useState, useEffect} from "react"
import  LogFilters  from "@/components/logs-filter"
import LogView  from "@/components/logs-view"
import type { LogEntry,LogFilters as LogFilterTypes } from "@/types/logs"
import axios from "axios"
import type { LogFiltersInterface } from "./utils/interface"
import { BASE_URL } from "./utils/constant"

export default function LogViewerPage() {
  const [logs, setLogs] = useState<LogEntry[]>([])
  // const slicedlogs= 
  const [loading,setLoading] = useState(false)
  const [filters, setFilters] = useState<LogFilterTypes>({
    search: "",
    levels: [],
    resourceId: "",
    startDate: "",
    endDate: "",
    page : 1,
    limit : 20
  })

  useEffect(() => {
  const fetchLogs = async () => {
    setLoading(true)
    try {
      const params : LogFiltersInterface = {};
      if(filters.page) params.page = filters.page.toString();
      if (filters.search) params.message = filters.search;
      if (filters.levels.length > 0) params.level = filters.levels.join(",");
      if (filters.resourceId) params.resourceId = filters.resourceId;
      if (filters.startDate) params.timestamp_start = filters.startDate;
      if (filters.endDate) params.timestamp_end = filters.endDate;
      const response = await axios.get(`${BASE_URL}/logs`, { params });
      setLogs((prev) => ([...(filters.page != 1 ? (prev || []): []) ,...response.data])); 
    } catch (error) {
      console.error("Error fetching logs:", error);
    } finally{
 
      setLoading(false)
    }

  };
  fetchLogs();
}, [filters.page , filters.endDate , filters.levels.sort().join(",") , filters.limit , filters.search , filters.startDate]);
  return (
    <div className="min-h-screen bg-background h-[100vh] overflow-hidden">
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Log Viewer</h1>
        </div>
        <LogFilters filters={filters} onFiltersChange={setFilters} />
       { !(loading && logs.length == 0) ?  <LogView logs={logs} onFiltersChange={setFilters} loading={loading}  onLoadingChange={setLoading} /> : <div className="flex items-center justify-center mt-[200px]"> Loading ...</div>} 
      </div>
    </div>
  )
}
