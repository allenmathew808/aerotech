import { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { capabilities } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Capabilities",
  description: "Our comprehensive manufacturing capabilities including 5-axis milling, turning, EDM, finishing, and assembly services.",
}

export default function CapabilitiesPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="container">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Manufacturing Capabilities
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From simple prototypes to complex production runs, we have the expertise and equipment 
            to deliver precision components across a wide range of industries.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {capabilities.map((capability, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="text-center mb-4">
                  <img
                    src={`/icons/icon-${capability.icon}.jpg`}
                    alt={`${capability.name} icon`}
                    className="w-16 h-16 mx-auto rounded-lg object-cover"
                  />
                </div>
                <CardTitle className="text-xl text-center">{capability.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4 text-center">
                  {capability.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Tolerances & Quality */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Tolerances & Quality Standards</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Dimensional Tolerances</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Standard features:</span>
                    <Badge variant="outline">±0.005″</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Precision features:</span>
                    <Badge variant="outline">±0.001″</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Critical features:</span>
                    <Badge variant="outline">±0.0005″</Badge>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Surface Finish</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Standard:</span>
                    <Badge variant="outline">Ra 63 µin</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Precision:</span>
                    <Badge variant="outline">Ra 32 µin</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Ultra-precision:</span>
                    <Badge variant="outline">Ra 16 µin</Badge>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Part Envelope</h3>
                <p className="text-muted-foreground">
                  Maximum part dimensions: 24″ × 16″ × 18″ (X × Y × Z)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Materials & Finishes */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Materials & Finishes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Metals</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Badge variant="secondary">Aluminum 6061/7075</Badge>
                  <Badge variant="secondary">Titanium Ti-6Al-4V</Badge>
                  <Badge variant="secondary">Stainless 17-4PH</Badge>
                  <Badge variant="secondary">Stainless 316/303</Badge>
                  <Badge variant="secondary">Inconel</Badge>
                  <Badge variant="secondary">Tool Steel</Badge>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Plastics</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Badge variant="secondary">PEEK</Badge>
                  <Badge variant="secondary">Delrin</Badge>
                  <Badge variant="secondary">Ultem</Badge>
                  <Badge variant="secondary">Nylon</Badge>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Surface Treatments</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Badge variant="secondary">Anodize Type II</Badge>
                  <Badge variant="secondary">Anodize Type III</Badge>
                  <Badge variant="secondary">Passivate</Badge>
                  <Badge variant="secondary">Electropolish</Badge>
                  <Badge variant="secondary">Nickel Plate</Badge>
                  <Badge variant="secondary">Chrome Plate</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Process Capabilities */}
        <div className="mt-16">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Process Capabilities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-accent">5</span>
                  </div>
                  <h3 className="font-semibold text-foreground">5-Axis Milling</h3>
                  <p className="text-sm text-muted-foreground">
                    Complex geometries, compound angles, and undercuts in a single setup
                  </p>
                </div>
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-accent">3</span>
                  </div>
                  <h3 className="font-semibold text-foreground">3-Axis Milling</h3>
                  <p className="text-sm text-muted-foreground">
                    High-speed machining for flat work, pockets, and simple contours
                  </p>
                </div>
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-accent">∞</span>
                  </div>
                  <h3 className="font-semibold text-foreground">Live Tooling</h3>
                  <p className="text-sm text-muted-foreground">
                    Turning with milling, drilling, and tapping operations
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
