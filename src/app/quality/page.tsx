import { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { qualityChecklist } from "@/lib/constants"
import { CheckCircle, Shield, FileText, Gauge, Package, Users } from "lucide-react"

export const metadata: Metadata = {
  title: "Quality",
  description: "Our comprehensive quality control process ensures every component meets or exceeds specifications with detailed inspection and documentation.",
}

export default function QualityPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="container">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Quality Built Into Every Part
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive quality control process ensures every component meets or exceeds 
            specifications with detailed inspection and documentation.
          </p>
        </div>

        {/* Quality Checklist */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {qualityChecklist.map((item, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Quality Check #{index + 1}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {item}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quality Workflow */}
        <div className="mb-16">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Our Quality Workflow</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                    <Shield className="w-10 h-10 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">First Article Inspection</h3>
                  <p className="text-muted-foreground">
                    Comprehensive inspection of initial parts with detailed reporting and documentation
                  </p>
                  <div className="space-y-2 text-sm">
                    <Badge variant="outline">Dimensional verification</Badge>
                    <Badge variant="outline">Material certification</Badge>
                    <Badge variant="outline">Surface finish analysis</Badge>
                  </div>
                </div>
                
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                    <Gauge className="w-10 h-10 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">In-Process Inspection</h3>
                  <p className="text-muted-foreground">
                    Continuous monitoring and verification during manufacturing operations
                  </p>
                  <div className="space-y-2 text-sm">
                    <Badge variant="outline">Probing routines</Badge>
                    <Badge variant="outline">Tool wear monitoring</Badge>
                    <Badge variant="outline">Process validation</Badge>
                  </div>
                </div>
                
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                    <FileText className="w-10 h-10 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Final Inspection</h3>
                  <p className="text-muted-foreground">
                    Complete verification with calibrated instruments and CMM measurement
                  </p>
                  <div className="space-y-2 text-sm">
                    <Badge variant="outline">CMM analysis</Badge>
                    <Badge variant="outline">Documentation</Badge>
                    <Badge variant="outline">Packaging verification</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inspection Equipment */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Inspection Equipment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Coordinate Measuring Machine (CMM)</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Brand:</span>
                    <Badge variant="outline">Hexagon/Zeiss</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Accuracy:</span>
                    <Badge variant="outline">0.0002&quot; repeatability</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Travel:</span>
                    <Badge variant="outline">24&quot; × 16&quot; × 18&quot;</Badge>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Hand Tools</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Badge variant="secondary">Digital calipers</Badge>
                  <Badge variant="secondary">Micrometers</Badge>
                  <Badge variant="secondary">Height gauges</Badge>
                  <Badge variant="secondary">Surface finish</Badge>
                  <Badge variant="secondary">Thread gauges</Badge>
                  <Badge variant="secondary">Radius gauges</Badge>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Specialized Equipment</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Badge variant="secondary">Optical comparator</Badge>
                  <Badge variant="secondary">Hardness tester</Badge>
                  <Badge variant="secondary">Surface analyzer</Badge>
                  <Badge variant="secondary">Thread analyzer</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Quality Documentation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Certificates & Reports</h3>
                <div className="space-y-2">
                  <Badge variant="outline" className="w-full justify-center">Material Test Reports (MTRs)</Badge>
                  <Badge variant="outline" className="w-full justify-center">Certificates of Conformance</Badge>
                  <Badge variant="outline" className="w-full justify-center">First Article Inspection Reports</Badge>
                  <Badge variant="outline" className="w-full justify-center">Dimensional Inspection Reports</Badge>
                  <Badge variant="outline" className="w-full justify-center">Surface Finish Reports</Badge>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Quality Standards</h3>
                <div className="space-y-2">
                  <Badge variant="secondary" className="w-full justify-center">AS9102 FAI Ready</Badge>
                  <Badge variant="secondary" className="w-full justify-center">ISO 9001:2015</Badge>
                  <Badge variant="secondary" className="w-full justify-center">Customer Specifications</Badge>
                  <Badge variant="secondary" className="w-full justify-center">Industry Standards</Badge>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Traceability</h3>
                <p className="text-muted-foreground">
                  Every part includes serialization, material lot numbers, and complete 
                  manufacturing history for full traceability.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quality Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardContent className="text-center py-8">
              <div className="text-4xl font-bold text-accent mb-2">99.8%</div>
              <p className="text-muted-foreground">First Pass Yield</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardContent className="text-center py-8">
              <div className="text-4xl font-bold text-accent mb-2">±0.0005&quot;</div>
              <p className="text-muted-foreground">Tolerance Capability</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardContent className="text-center py-8">
              <div className="text-4xl font-bold text-accent mb-2">24hr</div>
              <p className="text-muted-foreground">Inspection Turnaround</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardContent className="text-center py-8">
              <div className="text-4xl font-bold text-accent mb-2">100%</div>
              <p className="text-muted-foreground">Documentation Complete</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
