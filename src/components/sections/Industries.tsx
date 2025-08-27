import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { industries } from "@/lib/constants"

const industryDetails = {
  "Architecture & Construction": {
    description: "Precision components for architectural and construction applications",
    icon: "🏗️",
    features: ["Custom fixtures", "Structural components", "Precision fittings"]
  },
  "Automotive": {
    description: "High-volume automotive and racing components",
    icon: "🚗",
    features: ["High-speed production", "Tight tolerances", "Material variety"]
  },
  "Displays & Stands": {
    description: "Exhibition displays and presentation equipment",
    icon: "🖼️",
    features: ["Custom designs", "Lightweight materials", "Professional finish"]
  },
  "Medical": {
    description: "Precision medical device components and implants",
    icon: "🏥",
    features: ["Biocompatible materials", "Sterile packaging", "FDA compliance"]
  },
  "Mining": {
    description: "Heavy-duty mining equipment components",
    icon: "⛏️",
    features: ["Wear resistance", "High strength", "Corrosion protection"]
  },
  "Packaging": {
    description: "Packaging machinery and automation components",
    icon: "📦",
    features: ["High volume", "Precision timing", "Durability"]
  },
  "Tooling": {
    description: "Custom tooling and fixture solutions",
    icon: "🔧",
    features: ["Custom design", "Hard materials", "Long tool life"]
  }
}

export function Industries() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Industries We Serve
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From architecture to medical devices, we deliver precision components across diverse industries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry) => {
            const details = industryDetails[industry as keyof typeof industryDetails]
            return (
              <Card key={industry} className="border-0 shadow-lg hover:shadow-xl transition-shadow group">
                <CardHeader className="pb-4">
                  <div className="text-center space-y-3">
                    <div className="text-4xl">{details.icon}</div>
                    <CardTitle className="text-xl">{industry}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed text-center">
                    {details.description}
                  </p>
                  
                  <div className="space-y-2">
                    {details.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="w-full justify-center text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Industry Expertise Summary */}
        <div className="mt-16">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Cross-Industry Expertise</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-accent">40+</div>
                  <p className="text-sm text-muted-foreground">Years of experience</p>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-accent">1000+</div>
                  <p className="text-sm text-muted-foreground">Projects completed</p>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-accent">99%</div>
                  <p className="text-sm text-muted-foreground">Customer satisfaction</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
