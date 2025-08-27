import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { machinery } from "@/lib/constants"

export function Machinery() {
  return (
    <section className="py-16 lg:py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Manufacturing Equipment
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            State-of-the-art Haas CNC machines and precision inspection equipment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {machinery.map((machine, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <CardTitle className="text-2xl">{machine.name}</CardTitle>
                  <Badge variant="outline">{machine.type}</Badge>
                </div>
                {/* Real Machine Image */}
                <div className="aspect-video rounded-lg overflow-hidden mb-4">
                  <img
                    src={`/images/machinery/${machine.image}.jpg`}
                    alt={`${machine.name} - ${machine.type}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {machine.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  {machine.travels && (
                    <div>
                      <span className="text-sm font-medium text-foreground">Travels:</span>
                      <p className="text-sm text-muted-foreground">{machine.travels}</p>
                    </div>
                  )}
                  {machine.spindle && (
                    <div>
                      <span className="text-sm font-medium text-foreground">Spindle:</span>
                      <p className="text-sm text-muted-foreground">{machine.spindle}</p>
                    </div>
                  )}
                  {machine.bar && (
                    <div>
                      <span className="text-sm font-medium text-foreground">Bar Capacity:</span>
                      <p className="text-sm text-muted-foreground">{machine.bar}</p>
                    </div>
                  )}

                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
