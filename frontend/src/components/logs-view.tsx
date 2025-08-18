"use client"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Virtuoso } from "react-virtuoso"
import type { LogViewProps } from "@/utils/interface"
import { LEVEL_BADGE_STYLES, LEVEL_STYLES } from "@/utils/constant"

export default function LogView({ logs, loading, onFiltersChange, onLoadingChange }: LogViewProps) {
  if (logs.length === 0) {
    return (
      <Card className="p-8 text-center">
        <div className="text-muted-foreground">
          <div className="text-lg font-medium mb-2">No logs found</div>
          <div className="text-sm">Try adjusting your filters to see more results</div>
        </div>
      </Card>
    )
  }
  return (
    <Virtuoso
      style={{ height: "60vh" }} 
      totalCount={logs.length}
      endReached={() => {
        if (!loading) {
          onLoadingChange(true)
          onFiltersChange(prev => ({ ...prev, page: prev.page + 1 }))
        }
      }}
      itemContent={(index) => {
        const log = logs[index]
        return (
          <Card
            key={`${log.timestamp}_${index}`}
            className={cn(
              "mb-2 p-4 border-l-4 transition-colors hover:bg-muted/50",
              LEVEL_STYLES[log.level as keyof typeof LEVEL_STYLES]
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="text-sm text-muted-foreground font-mono">
                    {log.timestamp.toLocaleString()}
                  </span>
                  <Badge
                    className={cn(
                      "text-xs font-medium",
                      LEVEL_BADGE_STYLES[log.level as keyof typeof LEVEL_BADGE_STYLES]
                    )}
                  >
                    {log.level.toUpperCase()}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {log.resourceId}
                  </Badge>
                  {log.service && (
                    <Badge variant="secondary" className="text-xs">
                      {log.service}
                    </Badge>
                  )}
                </div>

                <div className="text-sm leading-relaxed break-words">
                  <code className="font-mono text-foreground bg-muted/30 px-1 py-0.5 rounded text-xs">
                    {log.message}
                  </code>
                </div>

                {log.metadata && Object.keys(log.metadata).length > 0 && (
                  <details className="mt-2">
                    <summary className="text-xs text-muted-foreground cursor-pointer hover:text-foreground">
                      Show metadata
                    </summary>
                    <pre className="mt-2 text-xs bg-muted p-2 rounded overflow-x-auto">
                      {JSON.stringify(log.metadata, null, 2)}
                    </pre>
                  </details>
                )}

                {(log.commit || log.traceId) && (
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    {log.commit && (
                      <span>
                        Commit: <code className="font-mono">{log.commit}</code>
                      </span>
                    )}
                    {log.traceId && (
                      <span>
                        Trace: <code className="font-mono">{log.traceId}</code>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Card>
        )
      }}
      components={{
        Footer: () =>
          loading ? (
            <Card className="p-8 text-center">
              <div className="text-muted-foreground">
                <div className="text-lg font-medium mb-2">Loading ...</div>
              </div>
            </Card>
          ) : null,
      }}
    />
  )
}
