import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { QRGenerator } from "@/components/qr-generator"
import { QRScanner } from "@/components/qr-scanner"
import { 
  AboutSection, 
  HowToUseSection, 
  FAQSection, 
  PrivacySection,
  TermsSection 
} from "@/components/content-sections"
import { Sparkles, QrCode, ScanLine } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border/40">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),transparent)]" />
          
          <div className="container mx-auto px-4 py-16 md:py-24 relative">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sparkles className="h-4 w-4" />
                <span>100% Free & Private</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
                Create & Scan{" "}
                <span className="text-primary">QR Codes</span>{" "}
                Instantly
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Generate professional, high-quality QR codes for URLs, WiFi, WhatsApp, email, events, and more. 
                Scan existing QR codes to decode them. All processing happens locally in your browser.
              </p>
            </div>

            {/* Mode Tabs */}
            <Tabs defaultValue="generate" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
                <TabsTrigger value="generate" className="gap-2">
                  <QrCode className="h-4 w-4" />
                  Generate QR
                </TabsTrigger>
                <TabsTrigger value="scan" className="gap-2">
                  <ScanLine className="h-4 w-4" />
                  Scan QR
                </TabsTrigger>
              </TabsList>

              <TabsContent value="generate">
                <QRGenerator />
              </TabsContent>

              <TabsContent value="scan">
                <div className="max-w-xl mx-auto">
                  <QRScanner />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Content Sections for SEO */}
        <div className="container mx-auto px-4 py-20 space-y-24">
          <AboutSection />
          <HowToUseSection />
          <FAQSection />
          <PrivacySection />
          <TermsSection />
        </div>
      </main>

      <Footer />
    </div>
  )
}
