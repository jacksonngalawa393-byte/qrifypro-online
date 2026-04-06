import { QrCode, Sparkles } from "lucide-react"
import Link from "next/link"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <QrCode className="h-5 w-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">
            QRify<span className="text-primary">Pro</span>
          </span>
        </Link>
        
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link 
            href="#about" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden md:block"
          >
            About
          </Link>
          <Link 
            href="#how-to-use" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden md:block"
          >
            How to Use
          </Link>
          <Link 
            href="#faq" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden md:block"
          >
            FAQ
          </Link>
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 text-xs font-medium text-primary">
            <Sparkles className="h-3 w-3" />
            <span>9 QR Types</span>
          </div>
        </nav>
      </div>
    </header>
  )
}
