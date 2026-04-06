"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import QRCodeStyling, { type Options } from "qr-code-styling"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { useQRHistory, QRHistory, type QRHistoryItem } from "@/components/qr-history"
import { 
  Link, 
  Wifi, 
  MessageCircle, 
  User, 
  Download,
  Image as ImageIcon,
  Palette,
  Settings2,
  X,
  QrCode,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Share2,
  Copy,
  Check,
  Twitter,
  Facebook,
  Linkedin,
  Save
} from "lucide-react"

type QRInputType = "url" | "wifi" | "whatsapp" | "vcard" | "email" | "phone" | "sms" | "location" | "event"

interface WiFiData {
  ssid: string
  password: string
  encryption: "WPA" | "WEP" | "nopass"
  hidden: boolean
}

interface WhatsAppData {
  phone: string
  message: string
}

interface VCardData {
  firstName: string
  lastName: string
  phone: string
  email: string
  organization: string
  title: string
  website: string
  address: string
}

interface EmailData {
  email: string
  subject: string
  body: string
}

interface SMSData {
  phone: string
  message: string
}

interface LocationData {
  latitude: string
  longitude: string
  label: string
}

interface EventData {
  title: string
  location: string
  startDate: string
  endDate: string
  description: string
}

const defaultQROptions: Options = {
  width: 300,
  height: 300,
  type: "svg",
  data: "https://example.com",
  dotsOptions: {
    color: "#ffffff",
    type: "rounded",
  },
  cornersSquareOptions: {
    color: "#ffffff",
    type: "extra-rounded",
  },
  cornersDotOptions: {
    color: "#ffffff",
    type: "dot",
  },
  backgroundOptions: {
    color: "#000000",
  },
  imageOptions: {
    crossOrigin: "anonymous",
    margin: 10,
    imageSize: 0.4,
  },
}

const inputTypeConfig = [
  { value: "url", icon: Link, label: "URL" },
  { value: "wifi", icon: Wifi, label: "WiFi" },
  { value: "whatsapp", icon: MessageCircle, label: "WhatsApp" },
  { value: "vcard", icon: User, label: "vCard" },
  { value: "email", icon: Mail, label: "Email" },
  { value: "phone", icon: Phone, label: "Phone" },
  { value: "sms", icon: MessageCircle, label: "SMS" },
  { value: "location", icon: MapPin, label: "Location" },
  { value: "event", icon: Calendar, label: "Event" },
] as const

export function QRGenerator() {
  const qrRef = useRef<HTMLDivElement>(null)
  const qrCodeRef = useRef<QRCodeStyling | null>(null)
  const [mounted, setMounted] = useState(false)
  const [inputType, setInputType] = useState<QRInputType>("url")
  const [copied, setCopied] = useState(false)
  const [showShare, setShowShare] = useState(false)
  
  // History
  const { history, addToHistory, removeFromHistory, clearHistory } = useQRHistory()
  
  // URL State
  const [url, setUrl] = useState("https://")
  
  // WiFi State
  const [wifiData, setWifiData] = useState<WiFiData>({
    ssid: "",
    password: "",
    encryption: "WPA",
    hidden: false,
  })
  
  // WhatsApp State
  const [whatsappData, setWhatsappData] = useState<WhatsAppData>({
    phone: "",
    message: "",
  })
  
  // VCard State
  const [vcardData, setVcardData] = useState<VCardData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    organization: "",
    title: "",
    website: "",
    address: "",
  })

  // Email State
  const [emailData, setEmailData] = useState<EmailData>({
    email: "",
    subject: "",
    body: "",
  })

  // SMS State
  const [smsData, setSmsData] = useState<SMSData>({
    phone: "",
    message: "",
  })

  // Phone State
  const [phoneNumber, setPhoneNumber] = useState("")

  // Location State
  const [locationData, setLocationData] = useState<LocationData>({
    latitude: "",
    longitude: "",
    label: "",
  })

  // Event State
  const [eventData, setEventData] = useState<EventData>({
    title: "",
    location: "",
    startDate: "",
    endDate: "",
    description: "",
  })
  
  // Styling State
  const [dotsColor, setDotsColor] = useState("#ffffff")
  const [bgColor, setBgColor] = useState("#000000")
  const [dotsType, setDotsType] = useState<Options["dotsOptions"]>({ type: "rounded", color: "#ffffff" })
  const [cornersType, setCornersType] = useState<Options["cornersSquareOptions"]>({ type: "extra-rounded", color: "#ffffff" })
  const [logoImage, setLogoImage] = useState<string | null>(null)
  const [logoSize, setLogoSize] = useState([0.4])
  const [errorCorrectionLevel, setErrorCorrectionLevel] = useState<"L" | "M" | "Q" | "H">("H")

  // Generate QR data based on input type
  const generateQRData = useCallback((): string => {
    switch (inputType) {
      case "url":
        return url || "https://example.com"
      case "wifi":
        if (!wifiData.ssid) return "WIFI:S:Example;T:WPA;P:password;;"
        return `WIFI:S:${wifiData.ssid};T:${wifiData.encryption};P:${wifiData.password};H:${wifiData.hidden};;`
      case "whatsapp":
        if (!whatsappData.phone) return "https://wa.me/"
        const phoneClean = whatsappData.phone.replace(/\D/g, "")
        return whatsappData.message 
          ? `https://wa.me/${phoneClean}?text=${encodeURIComponent(whatsappData.message)}`
          : `https://wa.me/${phoneClean}`
      case "vcard":
        const vcard = [
          "BEGIN:VCARD",
          "VERSION:3.0",
          `N:${vcardData.lastName};${vcardData.firstName};;;`,
          `FN:${vcardData.firstName} ${vcardData.lastName}`,
          vcardData.phone && `TEL:${vcardData.phone}`,
          vcardData.email && `EMAIL:${vcardData.email}`,
          vcardData.organization && `ORG:${vcardData.organization}`,
          vcardData.title && `TITLE:${vcardData.title}`,
          vcardData.website && `URL:${vcardData.website}`,
          vcardData.address && `ADR:;;${vcardData.address};;;;`,
          "END:VCARD",
        ].filter(Boolean).join("\n")
        return vcard
      case "email":
        if (!emailData.email) return "mailto:example@email.com"
        let emailUrl = `mailto:${emailData.email}`
        const params = []
        if (emailData.subject) params.push(`subject=${encodeURIComponent(emailData.subject)}`)
        if (emailData.body) params.push(`body=${encodeURIComponent(emailData.body)}`)
        if (params.length) emailUrl += `?${params.join("&")}`
        return emailUrl
      case "phone":
        return phoneNumber ? `tel:${phoneNumber}` : "tel:+1234567890"
      case "sms":
        if (!smsData.phone) return "sms:+1234567890"
        return smsData.message
          ? `sms:${smsData.phone}?body=${encodeURIComponent(smsData.message)}`
          : `sms:${smsData.phone}`
      case "location":
        if (!locationData.latitude || !locationData.longitude) {
          return "geo:0,0"
        }
        return locationData.label
          ? `geo:${locationData.latitude},${locationData.longitude}?q=${encodeURIComponent(locationData.label)}`
          : `geo:${locationData.latitude},${locationData.longitude}`
      case "event":
        if (!eventData.title) return "BEGIN:VEVENT\nSUMMARY:Event\nEND:VEVENT"
        const formatDate = (date: string) => {
          if (!date) return ""
          return new Date(date).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
        }
        const event = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "BEGIN:VEVENT",
          `SUMMARY:${eventData.title}`,
          eventData.location && `LOCATION:${eventData.location}`,
          eventData.startDate && `DTSTART:${formatDate(eventData.startDate)}`,
          eventData.endDate && `DTEND:${formatDate(eventData.endDate)}`,
          eventData.description && `DESCRIPTION:${eventData.description}`,
          "END:VEVENT",
          "END:VCALENDAR",
        ].filter(Boolean).join("\n")
        return event
      default:
        return "https://example.com"
    }
  }, [inputType, url, wifiData, whatsappData, vcardData, emailData, phoneNumber, smsData, locationData, eventData])

  // Get label for history
  const getQRLabel = useCallback((): string => {
    switch (inputType) {
      case "url": return url || "URL"
      case "wifi": return wifiData.ssid || "WiFi"
      case "whatsapp": return whatsappData.phone || "WhatsApp"
      case "vcard": return `${vcardData.firstName} ${vcardData.lastName}`.trim() || "Contact"
      case "email": return emailData.email || "Email"
      case "phone": return phoneNumber || "Phone"
      case "sms": return smsData.phone || "SMS"
      case "location": return locationData.label || `${locationData.latitude}, ${locationData.longitude}` || "Location"
      case "event": return eventData.title || "Event"
      default: return "QR Code"
    }
  }, [inputType, url, wifiData, whatsappData, vcardData, emailData, phoneNumber, smsData, locationData, eventData])

  // Initialize QR Code
  useEffect(() => {
    if (typeof window === "undefined") return
    
    if (!qrCodeRef.current) {
      qrCodeRef.current = new QRCodeStyling({
        ...defaultQROptions,
        data: "https://example.com",
      })
      
      if (qrRef.current) {
        qrRef.current.innerHTML = ""
        qrCodeRef.current.append(qrRef.current)
      }
      
      setMounted(true)
    }
  }, [])

  // Update QR Code when options change
  useEffect(() => {
    if (!qrCodeRef.current || !mounted) return

    const options: Partial<Options> = {
      data: generateQRData(),
      dotsOptions: {
        ...dotsType,
        color: dotsColor,
      },
      cornersSquareOptions: {
        ...cornersType,
        color: dotsColor,
      },
      cornersDotOptions: {
        color: dotsColor,
        type: "dot",
      },
      backgroundOptions: {
        color: bgColor,
      },
      qrOptions: {
        errorCorrectionLevel,
      },
    }

    if (logoImage) {
      options.image = logoImage
      options.imageOptions = {
        crossOrigin: "anonymous",
        margin: 10,
        imageSize: logoSize[0],
      }
    } else {
      options.image = undefined
    }

    qrCodeRef.current.update(options)
  }, [generateQRData, dotsColor, bgColor, dotsType, cornersType, logoImage, logoSize, errorCorrectionLevel, mounted])

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setLogoImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeLogo = () => {
    setLogoImage(null)
  }

  const downloadQR = async (extension: "png" | "svg") => {
    if (qrCodeRef.current) {
      await qrCodeRef.current.download({
        extension,
        name: "qr-code",
      })
    }
  }

  const saveToHistory = async () => {
    if (!qrCodeRef.current) return
    
    // Get blob for thumbnail
    const blob = await qrCodeRef.current.getRawData("png")
    if (!blob) return
    
    const reader = new FileReader()
    reader.onload = () => {
      addToHistory({
        type: inputType,
        data: generateQRData(),
        label: getQRLabel(),
        thumbnail: reader.result as string
      })
    }
    reader.readAsDataURL(blob)
  }

  const loadFromHistory = (item: QRHistoryItem) => {
    // Parse the data and set appropriate state
    setInputType(item.type as QRInputType)
    
    switch (item.type) {
      case "url":
        setUrl(item.data)
        break
      case "wifi":
        const ssidMatch = item.data.match(/S:([^;]+)/)
        const passMatch = item.data.match(/P:([^;]+)/)
        const typeMatch = item.data.match(/T:([^;]+)/)
        setWifiData({
          ssid: ssidMatch?.[1] || "",
          password: passMatch?.[1] || "",
          encryption: (typeMatch?.[1] as WiFiData["encryption"]) || "WPA",
          hidden: false
        })
        break
      // Add more cases as needed
    }
  }

  const handleDotsTypeChange = (value: string) => {
    setDotsType({ type: value as Options["dotsOptions"]["type"], color: dotsColor })
  }

  const handleCornersTypeChange = (value: string) => {
    setCornersType({ type: value as Options["cornersSquareOptions"]["type"], color: dotsColor })
  }

  const copyQRData = () => {
    navigator.clipboard.writeText(generateQRData())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareToSocial = (platform: "twitter" | "facebook" | "linkedin" | "whatsapp") => {
    const data = generateQRData()
    const text = encodeURIComponent(`Check out my QR Code: ${data}`)
    
    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${text}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(data)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(data)}`,
      whatsapp: `https://wa.me/?text=${text}`
    }
    
    window.open(urls[platform], "_blank", "width=600,height=400")
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Input & Customization Panel */}
        <div className="space-y-6">
          {/* Input Type Selection */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <Tabs value={inputType} onValueChange={(v) => setInputType(v as QRInputType)}>
                <TabsList className="grid w-full grid-cols-5 lg:grid-cols-9 h-auto gap-1 bg-transparent p-0 mb-6">
                  {inputTypeConfig.map(({ value, icon: Icon, label }) => (
                    <TabsTrigger 
                      key={value}
                      value={value} 
                      className="flex flex-col gap-1 py-2 px-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg border border-transparent data-[state=active]:border-primary/50"
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-[10px] leading-none">{label}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>

                {/* URL Tab */}
                <TabsContent value="url" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="url">Website URL</Label>
                    <Input
                      id="url"
                      type="url"
                      placeholder="https://yourwebsite.com"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="bg-background/50"
                    />
                  </div>
                </TabsContent>

                {/* WiFi Tab */}
                <TabsContent value="wifi" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="ssid">Network Name (SSID)</Label>
                    <Input
                      id="ssid"
                      placeholder="My WiFi Network"
                      value={wifiData.ssid}
                      onChange={(e) => setWifiData({ ...wifiData, ssid: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter password"
                      value={wifiData.password}
                      onChange={(e) => setWifiData({ ...wifiData, password: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Encryption</Label>
                    <Select
                      value={wifiData.encryption}
                      onValueChange={(v) => setWifiData({ ...wifiData, encryption: v as WiFiData["encryption"] })}
                    >
                      <SelectTrigger className="bg-background/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="WPA">WPA/WPA2</SelectItem>
                        <SelectItem value="WEP">WEP</SelectItem>
                        <SelectItem value="nopass">No Password</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>

                {/* WhatsApp Tab */}
                <TabsContent value="whatsapp" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="waPhone">Phone Number</Label>
                    <Input
                      id="waPhone"
                      type="tel"
                      placeholder="+1234567890"
                      value={whatsappData.phone}
                      onChange={(e) => setWhatsappData({ ...whatsappData, phone: e.target.value })}
                      className="bg-background/50"
                    />
                    <p className="text-xs text-muted-foreground">Include country code (e.g., +1 for USA)</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="waMessage">Pre-filled Message (Optional)</Label>
                    <Textarea
                      id="waMessage"
                      placeholder="Hello! I scanned your QR code."
                      value={whatsappData.message}
                      onChange={(e) => setWhatsappData({ ...whatsappData, message: e.target.value })}
                      className="bg-background/50 min-h-[80px]"
                    />
                  </div>
                </TabsContent>

                {/* vCard Tab */}
                <TabsContent value="vcard" className="mt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        value={vcardData.firstName}
                        onChange={(e) => setVcardData({ ...vcardData, firstName: e.target.value })}
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        value={vcardData.lastName}
                        onChange={(e) => setVcardData({ ...vcardData, lastName: e.target.value })}
                        className="bg-background/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vcardPhone">Phone</Label>
                    <Input
                      id="vcardPhone"
                      type="tel"
                      placeholder="+1234567890"
                      value={vcardData.phone}
                      onChange={(e) => setVcardData({ ...vcardData, phone: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vcardEmail">Email</Label>
                    <Input
                      id="vcardEmail"
                      type="email"
                      placeholder="john@example.com"
                      value={vcardData.email}
                      onChange={(e) => setVcardData({ ...vcardData, email: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="organization">Company</Label>
                      <Input
                        id="organization"
                        placeholder="Acme Inc."
                        value={vcardData.organization}
                        onChange={(e) => setVcardData({ ...vcardData, organization: e.target.value })}
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="title">Job Title</Label>
                      <Input
                        id="title"
                        placeholder="CEO"
                        value={vcardData.title}
                        onChange={(e) => setVcardData({ ...vcardData, title: e.target.value })}
                        className="bg-background/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vcardWebsite">Website</Label>
                    <Input
                      id="vcardWebsite"
                      type="url"
                      placeholder="https://yourwebsite.com"
                      value={vcardData.website}
                      onChange={(e) => setVcardData({ ...vcardData, website: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vcardAddress">Address</Label>
                    <Input
                      id="vcardAddress"
                      placeholder="123 Main St, City, Country"
                      value={vcardData.address}
                      onChange={(e) => setVcardData({ ...vcardData, address: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                </TabsContent>

                {/* Email Tab */}
                <TabsContent value="email" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="emailAddress">Email Address</Label>
                    <Input
                      id="emailAddress"
                      type="email"
                      placeholder="contact@example.com"
                      value={emailData.email}
                      onChange={(e) => setEmailData({ ...emailData, email: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emailSubject">Subject (Optional)</Label>
                    <Input
                      id="emailSubject"
                      placeholder="Hello from QR Code"
                      value={emailData.subject}
                      onChange={(e) => setEmailData({ ...emailData, subject: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emailBody">Message Body (Optional)</Label>
                    <Textarea
                      id="emailBody"
                      placeholder="I scanned your QR code and wanted to reach out..."
                      value={emailData.body}
                      onChange={(e) => setEmailData({ ...emailData, body: e.target.value })}
                      className="bg-background/50 min-h-[80px]"
                    />
                  </div>
                </TabsContent>

                {/* Phone Tab */}
                <TabsContent value="phone" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number</Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      placeholder="+1234567890"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="bg-background/50"
                    />
                    <p className="text-xs text-muted-foreground">
                      Scanning this QR code will initiate a phone call
                    </p>
                  </div>
                </TabsContent>

                {/* SMS Tab */}
                <TabsContent value="sms" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="smsPhone">Phone Number</Label>
                    <Input
                      id="smsPhone"
                      type="tel"
                      placeholder="+1234567890"
                      value={smsData.phone}
                      onChange={(e) => setSmsData({ ...smsData, phone: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="smsMessage">Pre-filled Message (Optional)</Label>
                    <Textarea
                      id="smsMessage"
                      placeholder="Your message here..."
                      value={smsData.message}
                      onChange={(e) => setSmsData({ ...smsData, message: e.target.value })}
                      className="bg-background/50 min-h-[80px]"
                    />
                  </div>
                </TabsContent>

                {/* Location Tab */}
                <TabsContent value="location" className="mt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="latitude">Latitude</Label>
                      <Input
                        id="latitude"
                        type="number"
                        step="any"
                        placeholder="40.7128"
                        value={locationData.latitude}
                        onChange={(e) => setLocationData({ ...locationData, latitude: e.target.value })}
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="longitude">Longitude</Label>
                      <Input
                        id="longitude"
                        type="number"
                        step="any"
                        placeholder="-74.0060"
                        value={locationData.longitude}
                        onChange={(e) => setLocationData({ ...locationData, longitude: e.target.value })}
                        className="bg-background/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="locationLabel">Location Name (Optional)</Label>
                    <Input
                      id="locationLabel"
                      placeholder="My Business Location"
                      value={locationData.label}
                      onChange={(e) => setLocationData({ ...locationData, label: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Tip: You can find coordinates on Google Maps by right-clicking any location
                  </p>
                </TabsContent>

                {/* Event Tab */}
                <TabsContent value="event" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="eventTitle">Event Title</Label>
                    <Input
                      id="eventTitle"
                      placeholder="Team Meeting"
                      value={eventData.title}
                      onChange={(e) => setEventData({ ...eventData, title: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventLocation">Location (Optional)</Label>
                    <Input
                      id="eventLocation"
                      placeholder="Conference Room A"
                      value={eventData.location}
                      onChange={(e) => setEventData({ ...eventData, location: e.target.value })}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">Start Date & Time</Label>
                      <Input
                        id="startDate"
                        type="datetime-local"
                        value={eventData.startDate}
                        onChange={(e) => setEventData({ ...eventData, startDate: e.target.value })}
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endDate">End Date & Time</Label>
                      <Input
                        id="endDate"
                        type="datetime-local"
                        value={eventData.endDate}
                        onChange={(e) => setEventData({ ...eventData, endDate: e.target.value })}
                        className="bg-background/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventDescription">Description (Optional)</Label>
                    <Textarea
                      id="eventDescription"
                      placeholder="Event details..."
                      value={eventData.description}
                      onChange={(e) => setEventData({ ...eventData, description: e.target.value })}
                      className="bg-background/50 min-h-[80px]"
                    />
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Customization Panel */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-6">
                <Settings2 className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Customize Design</h3>
              </div>
              
              <div className="space-y-6">
                {/* Colors */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Palette className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Colors</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dotsColor" className="text-sm">Foreground</Label>
                      <div className="flex gap-2">
                        <div 
                          className="h-10 w-10 rounded-lg border border-border cursor-pointer overflow-hidden"
                          style={{ backgroundColor: dotsColor }}
                        >
                          <input
                            type="color"
                            id="dotsColor"
                            value={dotsColor}
                            onChange={(e) => setDotsColor(e.target.value)}
                            className="h-full w-full cursor-pointer opacity-0"
                          />
                        </div>
                        <Input
                          value={dotsColor}
                          onChange={(e) => setDotsColor(e.target.value)}
                          className="flex-1 bg-background/50 font-mono text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bgColor" className="text-sm">Background</Label>
                      <div className="flex gap-2">
                        <div 
                          className="h-10 w-10 rounded-lg border border-border cursor-pointer overflow-hidden"
                          style={{ backgroundColor: bgColor }}
                        >
                          <input
                            type="color"
                            id="bgColor"
                            value={bgColor}
                            onChange={(e) => setBgColor(e.target.value)}
                            className="h-full w-full cursor-pointer opacity-0"
                          />
                        </div>
                        <Input
                          value={bgColor}
                          onChange={(e) => setBgColor(e.target.value)}
                          className="flex-1 bg-background/50 font-mono text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Style Options */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <QrCode className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">QR Style</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm">Dots Style</Label>
                      <Select value={dotsType?.type || "rounded"} onValueChange={handleDotsTypeChange}>
                        <SelectTrigger className="bg-background/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="square">Square</SelectItem>
                          <SelectItem value="dots">Dots</SelectItem>
                          <SelectItem value="rounded">Rounded</SelectItem>
                          <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                          <SelectItem value="classy">Classy</SelectItem>
                          <SelectItem value="classy-rounded">Classy Rounded</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm">Corners Style</Label>
                      <Select value={cornersType?.type || "extra-rounded"} onValueChange={handleCornersTypeChange}>
                        <SelectTrigger className="bg-background/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="square">Square</SelectItem>
                          <SelectItem value="dot">Dot</SelectItem>
                          <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Error Correction */}
                <div className="space-y-2">
                  <Label className="text-sm">Error Correction Level</Label>
                  <Select value={errorCorrectionLevel} onValueChange={(v) => setErrorCorrectionLevel(v as "L" | "M" | "Q" | "H")}>
                    <SelectTrigger className="bg-background/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="L">Low (7%)</SelectItem>
                      <SelectItem value="M">Medium (15%)</SelectItem>
                      <SelectItem value="Q">Quartile (25%)</SelectItem>
                      <SelectItem value="H">High (30%) - Recommended for logos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Logo Upload */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Logo</span>
                  </div>
                  
                  {logoImage ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="relative h-16 w-16 rounded-lg overflow-hidden border border-border">
                          <img src={logoImage} alt="Logo" className="h-full w-full object-cover" />
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={removeLogo}
                          className="gap-2"
                        >
                          <X className="h-4 w-4" />
                          Remove
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm">Logo Size: {Math.round(logoSize[0] * 100)}%</Label>
                        <Slider
                          value={logoSize}
                          onValueChange={setLogoSize}
                          min={0.1}
                          max={0.5}
                          step={0.05}
                          className="w-full"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                        <ImageIcon className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Click or drag to upload logo
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          PNG, JPG, SVG up to 5MB
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* QR Preview & Download */}
        <div className="lg:sticky lg:top-8 h-fit space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="text-center space-y-6">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <QrCode className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Live Preview</h3>
                </div>
                
                {/* QR Code Container */}
                <div 
                  className="mx-auto rounded-2xl overflow-hidden shadow-2xl inline-block"
                  style={{ backgroundColor: bgColor }}
                >
                  <div ref={qrRef} className="qr-container" />
                </div>

                {/* Action Buttons */}
                <div className="space-y-4">
                  {/* Download Buttons */}
                  <div className="flex gap-4 justify-center">
                    <Button
                      onClick={() => downloadQR("png")}
                      className="gap-2 bg-primary hover:bg-primary/90"
                    >
                      <Download className="h-4 w-4" />
                      Download PNG
                    </Button>
                    <Button
                      onClick={() => downloadQR("svg")}
                      variant="outline"
                      className="gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Download SVG
                    </Button>
                  </div>

                  {/* Secondary Actions */}
                  <div className="flex gap-2 justify-center flex-wrap">
                    <Button
                      onClick={saveToHistory}
                      variant="ghost"
                      size="sm"
                      className="gap-2"
                    >
                      <Save className="h-4 w-4" />
                      Save to History
                    </Button>
                    <Button
                      onClick={copyQRData}
                      variant="ghost"
                      size="sm"
                      className="gap-2"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copied ? "Copied!" : "Copy Data"}
                    </Button>
                    <Button
                      onClick={() => setShowShare(!showShare)}
                      variant="ghost"
                      size="sm"
                      className="gap-2"
                    >
                      <Share2 className="h-4 w-4" />
                      Share
                    </Button>
                  </div>

                  {/* Share Options */}
                  {showShare && (
                    <div className="flex gap-2 justify-center pt-2 animate-in fade-in slide-in-from-top-2">
                      <Button
                        onClick={() => shareToSocial("whatsapp")}
                        variant="outline"
                        size="icon"
                        className="h-10 w-10 hover:bg-green-50 hover:text-green-600"
                        title="Share on WhatsApp"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                      <Button
                        onClick={() => shareToSocial("twitter")}
                        variant="outline"
                        size="icon"
                        className="h-10 w-10"
                      >
                        <Twitter className="h-4 w-4" />
                      </Button>
                      <Button
                        onClick={() => shareToSocial("facebook")}
                        variant="outline"
                        size="icon"
                        className="h-10 w-10"
                      >
                        <Facebook className="h-4 w-4" />
                      </Button>
                      <Button
                        onClick={() => shareToSocial("linkedin")}
                        variant="outline"
                        size="icon"
                        className="h-10 w-10"
                      >
                        <Linkedin className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <p className="text-xs text-muted-foreground">
                  High-quality export • Vector SVG for print
                </p>
              </div>
            </CardContent>
          </Card>

          {/* History */}
          <QRHistory 
            history={history}
            onSelect={loadFromHistory}
            onRemove={removeFromHistory}
            onClear={clearHistory}
          />
        </div>
      </div>
    </div>
  )
}
