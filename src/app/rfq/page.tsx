import { Metadata } from "next"
import { RfqForm } from "@/components/sections/RfqForm"

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Submit your RFQ for precision CNC machining services. Get a detailed quote within 24 hours for your manufacturing project.",
}

export default function RfqPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Request a Quote
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tell us about your project and we&apos;ll provide a detailed quote within 24 hours. 
              Our team will review your requirements and provide competitive pricing with realistic lead times.
            </p>
          </div>

          <RfqForm />
        </div>
      </div>
    </div>
  )
}
