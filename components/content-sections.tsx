import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Shield, Zap, Palette, Download, Lock, Globe, CheckCircle2, HelpCircle, ScanLine, History, Share2 } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          About QRify Pro
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A free, professional-grade QR code generator and scanner designed for entrepreneurs, marketers, and individuals who need high-quality, customizable QR codes instantly.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">100% Private</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              All QR code generation and scanning happens locally in your browser. We never store, collect, or transmit your data to any server.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">Instant Generation</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Watch your QR code update in real-time as you type. No waiting, no page reloads - just instant results.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Palette className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">Fully Customizable</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Choose colors, styles, add your logo, and create QR codes that match your brand identity perfectly.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <ScanLine className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">QR Scanner</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Scan any QR code using your camera or upload an image. Instantly decode URLs, WiFi credentials, contacts, and more.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Globe className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">9 QR Types</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Create QR codes for URLs, WiFi, WhatsApp, vCards, Email, Phone, SMS, Location, and Calendar Events - all in one tool.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <History className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">History & Share</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Save your QR codes locally for quick access. Share directly to social media or copy data to clipboard.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Download className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">High-Quality Export</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Download your QR codes in PNG for digital use or SVG for perfect print quality at any size.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Lock className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">No Account Needed</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Start creating QR codes immediately. No sign-up, no email required, no strings attached.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Share2 className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">Social Sharing</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Share your QR codes directly to Twitter, Facebook, and LinkedIn with just one click.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export function HowToUseSection() {
  return (
    <section id="how-to-use" className="scroll-mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          How to Create Your QR Code
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Generate professional QR codes in three simple steps
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="relative">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold mb-6">
              1
            </div>
            <h3 className="font-semibold text-lg mb-2">Choose Your Type</h3>
            <p className="text-sm text-muted-foreground">
              Select from URL, WiFi, WhatsApp, or vCard. Enter your content in the input fields.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold mb-6">
              2
            </div>
            <h3 className="font-semibold text-lg mb-2">Customize Design</h3>
            <p className="text-sm text-muted-foreground">
              Pick your colors, choose dot and corner styles, upload your logo if desired.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold mb-6">
              3
            </div>
            <h3 className="font-semibold text-lg mb-2">Download & Use</h3>
            <p className="text-sm text-muted-foreground">
              Download as PNG for digital use or SVG for print. Your QR code is ready!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FAQSection() {
  const faqs = [
    {
      question: "Are the QR codes permanent?",
      answer: "Yes! QR codes generated by QRify Pro are static QR codes, meaning the data is encoded directly into the code itself. They will work forever as long as the destination (URL, WiFi network, etc.) remains active. There&apos;s no expiration date or dependency on our servers."
    },
    {
      question: "Is QRify Pro really free?",
      answer: "Yes, 100% free! There are no hidden charges, premium tiers, or feature limitations. You get full access to all customization options, all 9 QR code types, QR scanning, history, and high-quality downloads at no cost."
    },
    {
      question: "Is my data safe?",
      answer: "Absolutely. All QR code generation and scanning happens locally in your web browser using JavaScript. Your data never leaves your device - we have no servers storing your information. This is the most privacy-respecting approach possible."
    },
    {
      question: "What file formats can I download?",
      answer: "You can download your QR codes in PNG format for digital use (websites, social media, emails) or SVG format for print materials. SVG is a vector format that maintains perfect quality at any size, ideal for business cards, posters, and banners."
    },
    {
      question: "Can I add my company logo to the QR code?",
      answer: "Yes! You can upload any image (PNG, JPG, SVG) to be placed in the center of your QR code. We recommend using the &quot;High&quot; error correction level when adding logos to ensure the QR code remains scannable."
    },
    {
      question: "Will QR codes with logos still work?",
      answer: "Yes, as long as you use appropriate error correction settings. QR codes have built-in error correction that allows up to 30% of the code to be obscured while still remaining readable. Our generator uses high error correction by default when you add a logo."
    },
    {
      question: "What types of QR codes can I create?",
      answer: "You can create 9 different types: Website URLs, WiFi credentials (auto-connect on scan), WhatsApp direct messages, vCards (digital business cards), Email with pre-filled subject and body, Phone call links, SMS messages, GPS locations, and Calendar events."
    },
    {
      question: "How does the QR Scanner work?",
      answer: "Our QR Scanner uses your device&apos;s camera to detect and decode QR codes in real-time. You can also upload an image containing a QR code. The scanner automatically detects the type of QR code and shows you the decoded information."
    },
    {
      question: "Can I save my QR codes for later?",
      answer: "Yes! Click &quot;Save to History&quot; to store your QR codes locally in your browser. You can access them anytime from the Recent QR Codes section. Your history is stored only on your device for privacy."
    },
    {
      question: "Do I need to create an account?",
      answer: "No account required! Simply visit the page and start creating. No email sign-up, no personal information collected. Just instant QR code generation and scanning."
    }
  ]

  return (
    <section id="faq" className="scroll-mt-20">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <HelpCircle className="h-6 w-6 text-primary" />
          <h2 className="text-3xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Everything you need to know about using QRify Pro
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-border/50 rounded-lg bg-card/50 backdrop-blur-sm px-6"
            >
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="text-left font-medium">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export function PrivacySection() {
  return (
    <section id="privacy" className="scroll-mt-20">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <CardTitle>Privacy Policy</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
            <p className="text-sm font-medium text-foreground">
              QRify Pro is a legitimate QR code generation tool. We do NOT collect, store, or transmit any personal data. All processing happens 100% locally in your web browser.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              Client-Side Only Processing
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              QRify Pro is a client-side web application. All QR code generation happens entirely within your web browser using JavaScript. No data is ever sent to our servers. When you enter a URL, WiFi password, or contact information, it is processed locally on your device and encoded directly into the QR code image. We have no access to this data.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              No Data Collection
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We do not collect, store, log, or transmit any user data including: URLs, WiFi credentials, phone numbers, email addresses, contact information, or any other content you enter. Your data stays on your device at all times.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              No User Accounts
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              QRify Pro does not require registration or login. We do not collect email addresses, passwords, or any personal identification information. The service is completely anonymous.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              Local Storage Only
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you use the &quot;Save to History&quot; feature, your QR codes are stored only in your browser&apos;s local storage on your device. This data never leaves your device and can be cleared at any time through your browser settings.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              Third-Party Services
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our website may use standard web analytics (such as Vercel Analytics) to understand general usage patterns like page views. These analytics are anonymous and do not track the content of your QR codes. We may also display advertisements through Google AdSense, which uses cookies subject to Google&apos;s privacy policy.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              Contact Us
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you have any questions about our privacy practices, please contact us at qrifypro@gmail.com.
            </p>
          </div>

          <div className="pt-4 border-t border-border/50">
            <p className="text-xs text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

export function TermsSection() {
  return (
    <section id="terms" className="scroll-mt-20">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <CardTitle>Terms of Service</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
            <p className="text-sm font-medium text-foreground">
              QRify Pro is a free, legitimate tool for creating QR codes. By using this service, you agree to the following terms.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">About This Service</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              QRify Pro is a free online QR code generator that allows users to create customized QR codes for various purposes including website links, WiFi credentials, contact information, and more. The service operates entirely within your web browser with no server-side data processing.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Acceptable Use</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              QRify Pro is provided for lawful purposes only. You agree not to use this service to create QR codes that link to malicious content, phishing sites, illegal materials, malware, or content that infringes on others&apos; intellectual property rights. Users are solely responsible for the content encoded in their QR codes.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">No Warranty</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This service is provided &quot;as is&quot; without warranty of any kind, express or implied. While we strive to ensure QR codes are generated correctly, we recommend testing your QR codes before printing or large-scale distribution.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Ownership of QR Codes</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You retain full ownership of the QR codes you create using QRify Pro. You are free to use them for any legal purpose, including personal and commercial applications, without attribution to QRify Pro.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Contact</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              For any questions or concerns regarding these terms, please contact us at qrifypro@gmail.com.
            </p>
          </div>

          <div className="pt-4 border-t border-border/50">
            <p className="text-xs text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
