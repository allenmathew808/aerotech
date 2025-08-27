import Link from "next/link"
import { siteConfig } from "@/lib/constants"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-muted/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground font-bold text-sm">
                A
              </div>
              <span className="font-semibold">Aerotech Precision</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              Precision CNC machining for flight-critical confidence. 
              We hold to ±0.0005″ and deliver on schedule.
            </p>
            <div className="text-sm text-muted-foreground">
              <p>{siteConfig.address.street}</p>
              <p>{siteConfig.address.city}, {siteConfig.address.province} {siteConfig.address.postalCode}</p>
              <p>{siteConfig.address.country}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/capabilities" className="text-muted-foreground hover:text-foreground transition-colors">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/machinery" className="text-muted-foreground hover:text-foreground transition-colors">
                  Machinery
                </Link>
              </li>
              <li>
                <Link href="/quality" className="text-muted-foreground hover:text-foreground transition-colors">
                  Quality
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-muted-foreground hover:text-foreground transition-colors">
                  Industries
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h3 className="font-semibold mb-4">Contact & Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/rfq" className="text-muted-foreground hover:text-foreground transition-colors">
                  Request Quote
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Aerotech Precision Manufacturing. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Phone: {siteConfig.contact.phone}</span>
              <span>Email: {siteConfig.contact.email}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
