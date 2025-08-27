import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function RfqBand() {
  return (
    <section className="py-16 lg:py-20 bg-accent text-accent-foreground">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 opacity-90 leading-relaxed">
            Upload your RFQ and get a detailed quote within 24 hours. 
            Our team will review your requirements and provide competitive pricing 
            with realistic lead times.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            asChild
            className="group"
          >
            <Link href="/#rfq">
              Request Your Quote
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          
          <div className="mt-8 text-sm opacity-75">
            <p>✓ No minimum order quantity</p>
            <p>✓ Free technical consultation</p>
            <p>✓ Confidentiality guaranteed</p>
          </div>
        </div>
      </div>
    </section>
  )
}
