import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Users, 
  Settings, 
  Shield, 
  Clock 
} from "lucide-react"

const pillars = [
  {
    icon: Users,
    title: "40 Years of Experience",
    description: "We have over 40 years of experience and connections in the industry."
  },
  {
    icon: Settings,
    title: "Latest Machinery & Tooling",
    description: "We have recently upgraded Haas CNC milling and lathe machines for superior precision."
  },
  {
    icon: Shield,
    title: "Knowledgeable Collaboration",
    description: "Collaborating with your team is imperative for a successful project."
  },
  {
    icon: Clock,
    title: "Quality Production",
    description: "We employ machining best-practices and careful quality assurance for consistent production."
  }
]

export function Pillars() {
  return (
    <section className="py-16 lg:py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            A better way to start production.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We have over 40 years of experience and connections in the industry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <Card key={index} className="text-center border-0 shadow-lg bg-background">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center">
                  <pillar.icon className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl">{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
