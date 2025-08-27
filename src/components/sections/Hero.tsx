import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Hero() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-foreground">
                A value-oriented CNC machine shop in{" "}
                <span className="text-accent">Toronto</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                We strive to provide quality machined parts at competitive prices. 
                Over 40 years of experience with the latest machinery & tooling.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="/#rfq">Upload RFQ</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/capabilities">Explore capabilities</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-3">
              <Badge variant="secondary" className="text-sm">
                40+ years experience
              </Badge>
              <Badge variant="secondary" className="text-sm">
                Latest Haas machinery
              </Badge>
              <Badge variant="secondary" className="text-sm">
                Competitive pricing
              </Badge>
            </div>
          </div>

          {/* Right Image - Real Hero Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/images/hero-main.jpg"
                alt="Aerotech Precision Manufacturing - CNC Machine Shop"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
