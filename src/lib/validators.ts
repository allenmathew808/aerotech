import { z } from "zod"

export const rfqSchema = z.object({
  name: z.string().min(1, "Name is required"),
  company: z.string().min(1, "Company is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(1, "Phone is required"),
  message: z.string().min(10, "Please provide more details about your requirements"),
  qty: z.enum(["prototype", "low", "production"], {
    required_error: "Please select a quantity range",
  }),
  material: z.string().min(1, "Please select a material"),
  finish: z.string().min(1, "Please select a finish"),
  targetDate: z.string().min(1, "Target date is required"),
  fileNames: z.array(z.string()).optional(),
})

export type RFQFormData = z.infer<typeof rfqSchema>

export const materialOptions = [
  "6061 Aluminum",
  "7075 Aluminum",
  "Ti-6Al-4V Titanium",
  "17-4PH Stainless",
  "316 Stainless",
  "303 Stainless",
  "Inconel",
  "Tool Steel",
  "PEEK",
  "Delrin",
  "Ultem",
  "Other",
]

export const finishOptions = [
  "As Machined",
  "Bead Blast",
  "Anodize (Type II)",
  "Anodize (Type III)",
  "Passivate",
  "Electropolish",
  "Nickel Plate",
  "Chrome Plate",
  "Other",
]

export const qtyOptions = [
  { value: "prototype", label: "Prototype (1-10 pcs)" },
  { value: "low", label: "Low Volume (10-100 pcs)" },
  { value: "production", label: "Production (100+ pcs)" },
]
