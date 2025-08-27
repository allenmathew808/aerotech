import { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { industries } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Industries",
  description: "We serve diverse industries including aerospace, medical, automotive, energy, robotics, defense, and electronics with precision manufacturing solutions.",
}

const industryDetails = {
  "Architecture & Construction": {
    description: "Precision components for architectural and construction applications",
    icon: "🏗️",
    features: ["Custom fixtures", "Structural components", "Precision fittings", "Design support"],
    challenges: ["Custom requirements", "Structural integrity", "Precision assembly"],
    solutions: ["Custom design", "Quality materials", "Precision machining"]
  },
  "Automotive": {
    description: "High-volume automotive and racing components with tight tolerances",
    icon: "🚗",
    features: ["High-speed production", "Tight tolerances", "Material variety", "Cost efficiency"],
    challenges: ["Volume requirements", "Cost targets", "Quality consistency"],
    solutions: ["Automated processes", "Lean manufacturing", "Quality systems"]
  },
  "Displays & Stands": {
    description: "Exhibition displays and presentation equipment",
    icon: "🖼️",
    features: ["Custom designs", "Lightweight materials", "Professional finish", "Quick turnaround"],
    challenges: ["Custom designs", "Lightweight requirements", "Professional appearance"],
    solutions: ["Custom fabrication", "Lightweight materials", "Professional finishing"]
  },
  "Medical": {
    description: "Precision medical device components and implants with biocompatible materials",
    icon: "🏥",
    features: ["Biocompatible materials", "Sterile packaging", "FDA compliance", "Clean room"],
    challenges: ["Surface finish requirements", "Material biocompatibility", "Sterilization"],
    solutions: ["Ra 16 µin finish", "Medical-grade materials", "Validated processes"]
  },
  "Mining": {
    description: "Heavy-duty mining equipment components with wear resistance",
    icon: "⛏️",
    features: ["Wear resistance", "High strength", "Corrosion protection", "Durability"],
    challenges: ["Harsh environments", "Wear resistance", "Long service life"],
    solutions: ["Hard materials", "Surface treatments", "Quality assurance"]
  },
  "Packaging": {
    description: "Packaging machinery and automation components",
    icon: "📦",
    features: ["High volume", "Precision timing", "Durability", "Automation"],
    challenges: ["High volume", "Precision timing", "Continuous operation"],
    solutions: ["High-volume production", "Precision machining", "Quality systems"]
  },
  "Tooling": {
    description: "Custom tooling and fixture solutions",
    icon: "🔧",
    features: ["Custom design", "Hard materials", "Long tool life", "Precision"],
    challenges: ["Custom requirements", "Hard materials", "Precision requirements"],
    solutions: ["Custom design", "Hard material expertise", "Precision machining"]
  }
}

export default function IndustriesPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="container">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Industries We Serve
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From architecture to medical devices, we deliver precision components across diverse industries 
            with specialized knowledge and proven processes.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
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

        {/* Industry Solutions */}
        <div className="mb-16">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Industry-Specific Solutions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {industries.slice(0, 4).map((industry) => {
                  const details = industryDetails[industry as keyof typeof industryDetails]
                  return (
                    <div key={industry} className="space-y-4">
                      <h3 className="text-xl font-semibold text-foreground flex items-center space-x-2">
                        <span>{details.icon}</span>
                        <span>{industry}</span>
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Challenges</h4>
                          <div className="space-y-1">
                            {details.challenges.map((challenge, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {challenge}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Our Solutions</h4>
                          <div className="space-y-1">
                            {details.solutions.map((solution, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {solution}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Industry Expertise Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-xl text-center">Cross-Industry Experience</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">40+</div>
              <p className="text-muted-foreground">Years serving diverse industries</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-xl text-center">Industry Standards</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">8</div>
              <p className="text-muted-foreground">Major industry sectors served</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-xl text-center">Quality Compliance</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">100%</div>
              <p className="text-muted-foreground">Industry standard compliance</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
