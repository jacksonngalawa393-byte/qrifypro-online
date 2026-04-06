"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  History, 
  Trash2, 
  Download,
  ExternalLink,
  Clock,
  Link,
  Wifi,
  MessageCircle,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar
} from "lucide-react"

export interface QRHistoryItem {
  id: string
  type: string
  data: string
  label: string
  thumbnail: string
  createdAt: number
}

const STORAGE_KEY = "qrify-history"
const MAX_HISTORY_ITEMS = 20

export function useQRHistory() {
  const [history, setHistory] = useState<QRHistoryItem[]>([])

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setHistory(JSON.parse(stored))
      } catch {
        setHistory([])
      }
    }
  }, [])

  const addToHistory = (item: Omit<QRHistoryItem, "id" | "createdAt">) => {
    const newItem: QRHistoryItem = {
      ...item,
      id: crypto.randomUUID(),
      createdAt: Date.now()
    }
    
    setHistory(prev => {
      // Remove duplicate if exists
      const filtered = prev.filter(h => h.data !== item.data)
      const updated = [newItem, ...filtered].slice(0, MAX_HISTORY_ITEMS)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }

  const removeFromHistory = (id: string) => {
    setHistory(prev => {
      const updated = prev.filter(h => h.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }

  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem(STORAGE_KEY)
  }

  return { history, addToHistory, removeFromHistory, clearHistory }
}

const typeIcons: Record<string, React.ReactNode> = {
  url: <Link className="h-4 w-4" />,
  wifi: <Wifi className="h-4 w-4" />,
  whatsapp: <MessageCircle className="h-4 w-4" />,
  vcard: <User className="h-4 w-4" />,
  email: <Mail className="h-4 w-4" />,
  phone: <Phone className="h-4 w-4" />,
  sms: <MessageCircle className="h-4 w-4" />,
  location: <MapPin className="h-4 w-4" />,
  event: <Calendar className="h-4 w-4" />
}

interface QRHistoryProps {
  history: QRHistoryItem[]
  onSelect?: (item: QRHistoryItem) => void
  onRemove: (id: string) => void
  onClear: () => void
}

export function QRHistory({ history, onSelect, onRemove, onClear }: QRHistoryProps) {
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    
    if (diff < 60000) return "Just now"
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    if (diff < 604800000) return `${Math.floor(diff / 86400000)}d ago`
    
    return date.toLocaleDateString()
  }

  const downloadThumbnail = (item: QRHistoryItem) => {
    const link = document.createElement("a")
    link.href = item.thumbnail
    link.download = `qr-${item.type}-${Date.now()}.png`
    link.click()
  }

  if (history.length === 0) {
    return (
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardContent className="pt-6">
          <div className="text-center py-8 space-y-3">
            <History className="h-12 w-12 mx-auto text-muted-foreground/50" />
            <div>
              <p className="font-medium text-muted-foreground">No QR codes yet</p>
              <p className="text-sm text-muted-foreground/70">
                Your generated QR codes will appear here
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Recent QR Codes</h3>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {history.length}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        </div>

        <ScrollArea className="h-[300px] pr-4">
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="group flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                {/* Thumbnail */}
                <div 
                  className="w-14 h-14 rounded-lg bg-background overflow-hidden flex-shrink-0 cursor-pointer"
                  onClick={() => onSelect?.(item)}
                >
                  <img 
                    src={item.thumbnail} 
                    alt="QR Code" 
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-primary">
                      {typeIcons[item.type] || <Link className="h-4 w-4" />}
                    </span>
                    <span className="text-sm font-medium capitalize">{item.type}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    {item.label}
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground/70">
                    <Clock className="h-3 w-3" />
                    {formatDate(item.createdAt)}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => downloadThumbnail(item)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                  {item.type === "url" && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => window.open(item.data, "_blank")}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => onRemove(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
