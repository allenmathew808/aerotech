import { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { siteConfig } from "@/lib/constants"

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Aerotech Precision Manufacturing's history, team, and commitment to delivering precision CNC machining solutions.",
}

export default function AboutPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="container">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            About Aerotech Precision
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A family-owned precision manufacturing company with over 15 years of experience 
            delivering high-quality CNC machining solutions to industries worldwide.
          </p>
        </div>

        {/* Company Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2008, Aerotech Precision Manufacturing began as a small machine shop 
                with a vision to deliver exceptional quality and precision in CNC machining. 
                What started with a single Haas VF-4 has grown into a comprehensive manufacturing 
                facility serving diverse industries.
              </p>
              <p>
                Our journey has been driven by a commitment to continuous improvement, 
                investment in cutting-edge technology, and building lasting relationships 
                with our customers. Today, we&apos;re proud to serve aerospace, medical, automotive, 
                and other critical industries with the same dedication to quality that 
                inspired our founding.
              </p>
              <p>
                As a family-owned business, we understand the importance of trust, 
                reliability, and personal service. Every project we undertake receives 
                the attention and care it deserves, ensuring our customers can rely on 
                us for their most critical manufacturing needs.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
            <div className="space-y-4">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">Vision</h3>
                  <p className="text-muted-foreground">
                    To be the trusted partner for precision manufacturing, known for exceptional 
                    quality, reliability, and innovation in CNC machining solutions.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">Mission</h3>
                  <p className="text-muted-foreground">
                    Deliver precision manufacturing solutions that exceed customer expectations 
                    through advanced technology, skilled craftsmanship, and unwavering commitment to quality.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">Values</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Badge variant="secondary">Quality First</Badge>
                    <Badge variant="secondary">Customer Focus</Badge>
                    <Badge variant="secondary">Innovation</Badge>
                    <Badge variant="secondary">Integrity</Badge>
                    <Badge variant="secondary">Excellence</Badge>
                    <Badge variant="secondary">Reliability</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Our Team</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-accent">👨‍💼</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Leadership</h3>
                  <p className="text-muted-foreground">
                    Experienced management team with deep industry knowledge and 
                    commitment to operational excellence.
                  </p>
                </div>
                
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-accent">🔧</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Machinists</h3>
                  <p className="text-muted-foreground">
                    Skilled CNC machinists with decades of combined experience in 
                    precision manufacturing and quality control.
                  </p>
                </div>
                
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-accent">📏</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Quality Team</h3>
                  <p className="text-muted-foreground">
                    Dedicated quality control specialists ensuring every part meets 
                    or exceeds specifications and standards.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Facility & Location */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Our Facility</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Manufacturing Space</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Area:</span>
                    <Badge variant="outline">15,000 sq ft</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Production Area:</span>
                    <Badge variant="outline">12,000 sq ft</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Quality Lab:</span>
                    <Badge variant="outline">2,000 sq ft</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Office Space:</span>
                    <Badge variant="outline">1,000 sq ft</Badge>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Equipment & Technology</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Badge variant="secondary">Haas CNC Mills</Badge>
                  <Badge variant="secondary">Haas CNC Lathes</Badge>
                  <Badge variant="secondary">CMM Inspection</Badge>
                  <Badge variant="secondary">Advanced Tooling</Badge>
                  <Badge variant="secondary">CAD/CAM Software</Badge>
                  <Badge variant="secondary">Quality Systems</Badge>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Certifications & Standards</h3>
                <div className="space-y-2">
                  <Badge variant="outline" className="w-full justify-center">ISO 9001:2015</Badge>
                  <Badge variant="outline" className="w-full justify-center">AS9102 FAI Ready</Badge>
                  <Badge variant="outline" className="w-full justify-center">Customer Audits</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Location & Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Address</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p>{siteConfig.address.street}</p>
                  <p>{siteConfig.address.city}, {siteConfig.address.province} {siteConfig.address.postalCode}</p>
                  <p>{siteConfig.address.country}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Contact Information</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Phone:</span>
                    <Badge variant="outline">{siteConfig.contact.phone}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Email:</span>
                    <Badge variant="outline">{siteConfig.contact.email}</Badge>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Business Hours</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p>Monday - Friday: 7:00 AM - 5:00 PM EST</p>
                  <p>Saturday: 8:00 AM - 12:00 PM EST</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>

               {/* Map */}
               <div className="aspect-video rounded-lg overflow-hidden border border-slate-200">
                 <a 
                   href="https://maps.google.com/?q=484+Champagne+Drive+North+York+ON+M3J+2T9+Canada" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="block w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 transition-colors"
                 >
                   <div className="w-full h-full flex items-center justify-center">
                     <div className="text-center space-y-3">
                       <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                         <svg
                           className="w-8 h-8 text-accent"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                         >
                           <path
                             strokeLinecap="round"
                             strokeLinejoin="round"
                             strokeWidth={1.5}
                             d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                           />
                           <path
                             strokeLinecap="round"
                             strokeLinejoin="round"
                             strokeWidth={1.5}
                             d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                           />
                         </svg>
                       </div>
                       <p className="text-sm font-medium text-slate-600">
                         {siteConfig.address.street}
                       </p>
                       <p className="text-sm font-medium text-slate-600">
                         {siteConfig.address.city}, {siteConfig.address.province} {siteConfig.address.postalCode}
                       </p>
                       <p className="text-xs text-slate-500">
                         Click to view on Google Maps
                       </p>
                     </div>
                   </div>
                 </a>
               </div>
            </CardContent>
          </Card>
        </div>

        {/* Company Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardContent className="text-center py-8">
              <div className="text-4xl font-bold text-accent mb-2">15+</div>
              <p className="text-muted-foreground">Years in Business</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardContent className="text-center py-8">
              <div className="text-4xl font-bold text-accent mb-2">25+</div>
              <p className="text-muted-foreground">Team Members</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardContent className="text-center py-8">
              <div className="text-4xl font-bold text-accent mb-2">500+</div>
              <p className="text-muted-foreground">Projects Completed</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
            <CardContent className="text-center py-8">
              <div className="text-4xl font-bold text-accent mb-2">98%</div>
              <p className="text-muted-foreground">Customer Satisfaction</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
