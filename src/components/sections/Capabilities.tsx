import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { capabilities } from "@/lib/constants"

export function Capabilities() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Manufacturing Capabilities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From simple prototypes to complex production runs, we have the expertise and equipment to deliver
          </p>
        </div>

        {/* Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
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
                <p className="text-muted-foreground leading-relaxed text-center">
                  {capability.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Specification Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tolerances */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Tolerances</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Feature-dependent:</span>
                <Badge variant="outline">±0.0005″</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Surface finish:</span>
                <Badge variant="outline">Ra 32 µin</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Part envelope:</span>
                <Badge variant="outline">24″×16″×18″</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Materials */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Materials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Aluminum:</span>
                  <Badge variant="outline">6061/7075</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Titanium:</span>
                  <Badge variant="outline">Ti-6Al-4V</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Stainless:</span>
                  <Badge variant="outline">17-4PH/316/303</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Exotics:</span>
                  <Badge variant="outline">Inconel/Tool Steel</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Plastics:</span>
                  <Badge variant="outline">PEEK/Delrin/Ultem</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Certificates */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Certificates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <Badge variant="secondary" className="w-full justify-center">Material certs & heat lots</Badge>
                <Badge variant="secondary" className="w-full justify-center">AS9102 FAI</Badge>
                <Badge variant="secondary" className="w-full justify-center">Inspection reports</Badge>
                <Badge variant="secondary" className="w-full justify-center">C of C & MTRs</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
