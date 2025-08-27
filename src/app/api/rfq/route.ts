import { NextRequest, NextResponse } from "next/server"
import { rfqSchema } from "@/lib/validators"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate the request body
    const validationResult = rfqSchema.safeParse(body)
    
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          error: "Validation failed", 
          issues: validationResult.error.issues 
        },
        { status: 400 }
      )
    }

    const data = validationResult.data
    
    // Log the RFQ submission (in production, this would go to a database)
    console.log("New RFQ Submission:", {
      timestamp: new Date().toISOString(),
      name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone,
      message: data.message,
      qty: data.qty,
      material: data.material,
      finish: data.finish,
      targetDate: data.targetDate,
      fileNames: data.fileNames || [],
    })

    // In a real application, you would:
    // 1. Store the RFQ in a database
    // 2. Send notification emails to the team
    // 3. Create a ticket in your CRM system
    // 4. Send a confirmation email to the customer

    return NextResponse.json({
      ok: true,
      receivedAt: new Date().toISOString(),
      message: "RFQ submitted successfully. We'll get back to you within 24 hours.",
      reference: `RFQ-${Date.now()}`,
    })

  } catch (error) {
    console.error("RFQ API Error:", error)
    
    return NextResponse.json(
      { 
        error: "Internal server error",
        message: "Failed to process RFQ. Please try again."
      },
      { status: 500 }
    )
  }
}
