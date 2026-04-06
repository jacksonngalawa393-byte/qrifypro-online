"use client"

import { useCallback, useRef, useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import QrScanner from "qr-scanner"
import { 
  Upload, 
  Copy, 
  ExternalLink, 
  Check,
  ScanLine,
  Loader2,
  ImageIcon,
  RefreshCw,
  Camera,
  X
} from "lucide-react"

interface ScanResult {
  data: string
  type: "url" | "wifi" | "vcard" | "text" | "whatsapp" | "email" | "phone" | "sms"
  parsed?: Record<string, string>
}

function detectQRType(data: string): ScanResult {
  const result: ScanResult = { data, type: "text" }
  
  if (data.match(/^https?:\/\//i)) {
    result.type = "url"
    if (data.includes("wa.me") || data.includes("whatsapp.com")) {
      result.type = "whatsapp"
      const phoneMatch = data.match(/wa\.me\/(\d+)/)
      const messageMatch = data.match(/text=([^&]+)/)
      result.parsed = {
        phone: phoneMatch?.[1] || "",
        message: messageMatch ? decodeURIComponent(messageMatch[1]) : ""
      }
    }
  }
  
  if (data.startsWith("WIFI:")) {
    result.type = "wifi"
    const ssidMatch = data.match(/S:([^;]+)/)
    const passMatch = data.match(/P:([^;]+)/)
    const typeMatch = data.match(/T:([^;]+)/)
    result.parsed = {
      ssid: ssidMatch?.[1] || "",
      password: passMatch?.[1] || "",
      encryption: typeMatch?.[1] || "WPA"
    }
  }
  
  if (data.startsWith("BEGIN:VCARD")) {
    result.type = "vcard"
    const nameMatch = data.match(/FN:(.+)/)
    const telMatch = data.match(/TEL[^:]*:(.+)/)
    const emailMatch = data.match(/EMAIL[^:]*:(.+)/)
    const orgMatch = data.match(/ORG:(.+)/)
    result.parsed = {
      name: nameMatch?.[1] || "",
      phone: telMatch?.[1] || "",
      email: emailMatch?.[1] || "",
      organization: orgMatch?.[1] || ""
    }
  }
  
  if (data.match(/^mailto:/i)) {
    result.type = "email"
    const email = data.replace(/^mailto:/i, "").split("?")[0]
    result.parsed = { email }
  }
  
  if (data.match(/^tel:/i)) {
    result.type = "phone"
    result.parsed = { phone: data.replace(/^tel:/i, "") }
  }
  
  if (data.match(/^(sms|smsto):/i)) {
    result.type = "sms"
    const phone = data.replace(/^(sms|smsto):/i, "").split("?")[0]
    const bodyMatch = data.match(/body=([^&]+)/i)
    result.parsed = {
      phone,
      message: bodyMatch ? decodeURIComponent(bodyMatch[1]) : ""
    }
  }
  
  return result
}

const ACCEPTED_IMAGE_TYPES = "image/png,image/jpeg,image/jpg,image/gif,image/webp,image/bmp"

export function QRScanner() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const scannerRef = useRef<QrScanner | null>(null)
  
  const [result, setResult] = useState<ScanResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [cameraActive, setCameraActive] = useState(false)
  const [hasCamera, setHasCamera] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Check if device has camera
  useEffect(() => {
    setMounted(true)
    QrScanner.hasCamera().then(setHasCamera).catch(() => setHasCamera(false))
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      const scanner = scannerRef.current
      if (scanner) {
        try {
          scanner.destroy()
        } catch {
          // Ignore cleanup errors
        }
        scannerRef.current = null
      }
    }
  }, [])

  // Scan image file using QrScanner
  const handleFileUpload = useCallback(async (file: File) => {
    const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/gif", "image/webp", "image/bmp"]
    if (!validTypes.includes(file.type) && !file.name.match(/\.(png|jpe?g|gif|webp|bmp)$/i)) {
      setError("Please upload a valid image file (PNG, JPG, GIF, WebP, or BMP)")
      return
    }

    setError(null)
    setResult(null)
    setLoading(true)

    try {
      const scanResult = await QrScanner.scanImage(file, { returnDetailedScanResult: true })
      setResult(detectQRType(scanResult.data))
    } catch {
      setError("No QR code found in this image. Please make sure the QR code is clear and visible.")
    } finally {
      setLoading(false)
    }
  }, [])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFileUpload(file)
  }, [handleFileUpload])

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFileUpload(file)
  }, [handleFileUpload])

  const startCamera = useCallback(async () => {
    if (!videoRef.current) {
      setError("Video element not ready. Please try again.")
      return
    }
    
    // Clean up any existing scanner first
    if (scannerRef.current) {
      try {
        scannerRef.current.destroy()
      } catch {
        // Ignore
      }
      scannerRef.current = null
    }
    
    try {
      setError(null)
      setResult(null)
      setCameraActive(true)

      const scanner = new QrScanner(
        videoRef.current,
        (scanResult) => {
          // Save result
          const detected = detectQRType(scanResult.data)
          setResult(detected)
          
          // Stop scanner safely after finding QR code
          setTimeout(() => {
            if (scannerRef.current) {
              try {
                scannerRef.current.destroy()
              } catch {
                // Ignore
              }
              scannerRef.current = null
            }
            setCameraActive(false)
          }, 100)
        },
        {
          preferredCamera: "environment",
          highlightScanRegion: true,
          highlightCodeOutline: true,
          returnDetailedScanResult: true,
          maxScansPerSecond: 5,
        }
      )
      
      scannerRef.current = scanner
      await scanner.start()
    } catch (err) {
      console.log("[v0] Camera start error:", err)
      setError("Unable to access camera. Please check permissions or upload an image instead.")
      setCameraActive(false)
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (scannerRef.current) {
      try {
        scannerRef.current.destroy()
      } catch {
        // Ignore destroy errors
      }
      scannerRef.current = null
    }
    setCameraActive(false)
  }, [])

  const copyToClipboard = useCallback(() => {
    if (result?.data) {
      navigator.clipboard.writeText(result.data)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [result])

  const openLink = useCallback(() => {
    if (result?.data) {
      if (result.type === "url" || result.type === "whatsapp") {
        window.open(result.data, "_blank", "noopener,noreferrer")
      } else if (result.type === "email") {
        window.open(`mailto:${result.parsed?.email}`, "_self")
      } else if (result.type === "phone") {
        window.open(`tel:${result.parsed?.phone}`, "_self")
      }
    }
  }, [result])

  const resetScanner = useCallback(() => {
    stopCamera()
    setResult(null)
    setError(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }, [stopCamera])

  const getTypeLabel = (type: ScanResult["type"]) => {
    const labels: Record<ScanResult["type"], string> = {
      url: "Website URL",
      wifi: "WiFi Network",
      vcard: "Contact Card",
      whatsapp: "WhatsApp Link",
      email: "Email Address",
      phone: "Phone Number",
      sms: "SMS Message",
      text: "Plain Text"
    }
    return labels[type]
  }

  const getTypeIcon = (type: ScanResult["type"]) => {
    const icons: Record<ScanResult["type"], string> = {
      url: "🔗",
      wifi: "📶",
      vcard: "👤",
      whatsapp: "💬",
      email: "📧",
      phone: "📞",
      sms: "💬",
      text: "📝"
    }
    return icons[type]
  }

  if (!mounted) {
    return (
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardContent className="pt-6">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardContent className="pt-6">
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ScanLine className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-lg">QR Code Scanner</h3>
          </div>
          
          <p className="text-sm text-muted-foreground">
            {hasCamera ? "Scan with camera or upload a QR code image" : "Upload a QR code image to decode"}
          </p>

          {/* Single video element - always in DOM, visibility controlled by CSS */}
          <div 
            className={`relative rounded-xl overflow-hidden bg-black transition-all ${cameraActive ? 'block min-h-[300px]' : 'h-0 overflow-hidden'}`}
          >
            <video 
              ref={videoRef}
              className="w-full min-h-[300px] object-cover"
              playsInline
              muted
              autoPlay
            />
            {cameraActive && (
              <>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-48 h-48 border-2 border-primary/50 rounded-lg" />
                </div>
                <Button
                  onClick={stopCamera}
                  variant="destructive"
                  size="icon"
                  className="absolute top-3 right-3 z-10"
                >
                  <X className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>

          {/* Loading State */}
          {loading && !cameraActive && (
            <div className="flex flex-col items-center justify-center gap-3 py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">Scanning QR code...</span>
            </div>
          )}

          {/* Result Display */}
          {result && !loading && !cameraActive && (
            <div className="bg-muted/50 rounded-xl p-6 space-y-4 text-left">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{getTypeIcon(result.type)}</span>
                <span className="text-sm font-medium text-primary">
                  {getTypeLabel(result.type)}
                </span>
              </div>
              
              <div className="bg-background rounded-lg p-4 break-all border">
                <code className="text-sm">{result.data}</code>
              </div>

              {result.parsed && Object.keys(result.parsed).some(k => result.parsed?.[k]) && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Details</p>
                  {Object.entries(result.parsed).map(([key, value]) => (
                    value && (
                      <div key={key} className="flex gap-2 text-sm">
                        <span className="text-muted-foreground capitalize min-w-[80px]">{key}:</span>
                        <span className="font-medium break-all">{value}</span>
                      </div>
                    )
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-4">
                <Button onClick={copyToClipboard} variant="outline" size="sm" className="gap-2">
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied!" : "Copy Data"}
                </Button>
                {(result.type === "url" || result.type === "whatsapp" || result.type === "email" || result.type === "phone") && (
                  <Button onClick={openLink} variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    {result.type === "email" ? "Send Email" : result.type === "phone" ? "Call" : "Open Link"}
                  </Button>
                )}
                <Button onClick={resetScanner} variant="ghost" size="sm" className="gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Scan Another
                </Button>
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && !loading && !cameraActive && (
            <div className="space-y-4">
              <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 text-sm text-destructive">
                {error}
              </div>
              <Button onClick={resetScanner} variant="outline" size="sm" className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Try Again
              </Button>
            </div>
          )}

          {/* Main Actions - Camera + Upload */}
          {!result && !loading && !cameraActive && !error && (
            <div className="space-y-6">
              {/* Camera Button (only if device has camera) */}
              {hasCamera && (
                <Button onClick={startCamera} size="lg" className="gap-2 w-full max-w-xs">
                  <Camera className="h-5 w-5" />
                  Scan with Camera
                </Button>
              )}

              {/* Divider */}
              {hasCamera && (
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground">OR</span>
                  <div className="flex-1 h-px bg-border" />
                </div>
              )}

              {/* Upload Area */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`
                  relative border-2 border-dashed rounded-xl p-8 transition-all cursor-pointer
                  ${dragActive 
                    ? "border-primary bg-primary/5" 
                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                  }
                `}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={ACCEPTED_IMAGE_TYPES}
                  onChange={handleInputChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                
                <div className="flex flex-col items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <ImageIcon className="h-8 w-8 text-primary" />
                  </div>
                  
                  <div className="space-y-2">
                    <p className="font-medium">
                      {dragActive ? "Drop your image here" : "Click or drag to upload QR image"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      PNG, JPG, GIF, WebP, BMP supported
                    </p>
                  </div>
                  
                  <Button variant="outline" className="gap-2 pointer-events-none">
                    <Upload className="h-4 w-4" />
                    Choose Image
                  </Button>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                {hasCamera 
                  ? "No camera? Upload a screenshot or image of the QR code instead."
                  : "Upload a screenshot or image containing a QR code to decode it."
                }
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
