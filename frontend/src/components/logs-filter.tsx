"use client"

import React, { useState, useEffect } from "react"
import { Search, Calendar, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import type { LogFilters as LogFiltersType } from "@/types/logs"

interface LogFiltersProps {
  filters: LogFiltersType
  onFiltersChange: (filters: LogFiltersType) => void
}

const LOG_LEVELS = [
    { value: "error", label: "Error", color: "bg-red-500" },
    { value: "warn", label: "Warning", color: "bg-yellow-500" },
    { value: "info", label: "Info", color: "bg-blue-500" },
    { value: "debug", label: "Debug", color: "bg-gray-500" },
]

export default React.memo(function LogFilters({ onFiltersChange  }: LogFiltersProps) {
    const [filters, setFilter ] = useState<LogFiltersType>({
        search: "",
        levels: [],
    resourceId: "",
    startDate: "",
    endDate: "",
    page :1,
    limit : 20
    })
 useEffect(() => {
    const timer = setTimeout(() => {
      onFiltersChange({ ...filters, page : 1})
    }, 1000)
    return () => clearTimeout(timer)
  }, [filters])




  const handleLevelToggle = (level: string) => {
    const newLevels = filters.levels.includes(level)
      ? filters.levels.filter((l) => l !== level)
      : [...filters.levels, level]

    setFilter({ ...filters, levels: newLevels })
  }

  const clearFilters = () => {
    setFilter({
      search: "",
      levels: [],
      resourceId: "",
      startDate: "",
      endDate: "",
      page :1,
      limit : 20
    })
  }

  const hasActiveFilters =
    filters.search || filters.levels.length > 0 || filters.resourceId || filters.startDate || filters.endDate

  return (
    <Card className="p-4 sticky top-0 z-10 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex flex-col gap-4">
        {/* Top row - Search and Resource ID */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search logs..."
              value={filters.search}
              onChange={(e) => setFilter({...filters, search :e.target.value})}
              className="pl-10"
            />
          </div>

          <div className="flex-1">
            <Input
              placeholder="Resource ID"
              value={filters.resourceId}
              onChange={(e) => setFilter({ ...filters, resourceId: e.target.value })}
            />
          </div>
        </div>

        {/* Bottom row - Level filters, Date range, and Clear */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          {/* Level filters */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start bg-transparent">
                <Filter className="mr-2 h-4 w-4" />
                Levels
                {filters.levels.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filters.levels.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56" align="start">
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Log Levels</h4>
                {LOG_LEVELS.map((level) => (
                  <div key={level.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={level.value}
                      checked={filters.levels.includes(level.value)}
                      onCheckedChange={() => handleLevelToggle(level.value)}
                    />
                    <label
                      htmlFor={level.value}
                      className="flex items-center space-x-2 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      <div className={`w-2 h-2 rounded-full ${level.color}`} />
                      <span>{level.label}</span>
                    </label>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          {/* Date range */}
          <div className="flex gap-2">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="datetime-local"
                value={filters.startDate}
                onChange={(e) => setFilter({ ...filters, startDate: e.target.value })}
                className="pl-10 w-48"
                placeholder="Start date"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="datetime-local"
                value={filters.endDate}
                onChange={(e) => setFilter({ ...filters, endDate: e.target.value })}
                className="pl-10 w-48"
                placeholder="End date"
              />
            </div>
          </div>

          {/* Clear filters */}
          {hasActiveFilters && (
            <Button variant="ghost" onClick={clearFilters} className="text-muted-foreground">
              Clear filters
            </Button>
          )}
           {hasActiveFilters && (
            <Button variant="ghost" onClick={clearFilters} className="text-muted-foreground">
              Apply filters
            </Button>
          )}
        </div>

        {/* Active filters display */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2">
            {filters.search && <Badge variant="secondary">Search: {filters.search}</Badge>}
            {filters.levels.map((level) => (
              <Badge key={level} variant="secondary">
                Level: {level}
              </Badge>
            ))}
            {filters.resourceId && <Badge variant="secondary">Resource: {filters.resourceId}</Badge>}
            {filters.startDate && (
              <Badge variant="secondary">From: {new Date(filters.startDate).toLocaleString()}</Badge>
            )}
            {filters.endDate && <Badge variant="secondary">To: {new Date(filters.endDate).toLocaleString()}</Badge>}
          </div>
        )}
      </div>
    </Card>
  )
})
