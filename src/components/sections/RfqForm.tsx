"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Toast } from "@/components/ui/toast"
import { rfqSchema, type RFQFormData, materialOptions, finishOptions, qtyOptions } from "@/lib/validators"
import { Upload, FileText, Send } from "lucide-react"

export function RfqForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RFQFormData>({
    resolver: zodResolver(rfqSchema),
  })

  const onSubmit = async (data: RFQFormData) => {
    setIsSubmitting(true)
    setShowError(false)
    setShowSuccess(false)

    try {
      const formData = {
        ...data,
        fileNames: selectedFiles.map(file => file.name),
      }

      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setShowSuccess(true)
        reset()
        setSelectedFiles([])
        setTimeout(() => setShowSuccess(false), 5000)
      } else {
        const errorData = await response.json()
        setErrorMessage(errorData.message || "Failed to submit RFQ")
        setShowError(true)
        setTimeout(() => setShowError(false), 5000)
      }
    } catch (error) {
      setErrorMessage("Network error. Please try again.")
      setShowError(true)
      setTimeout(() => setShowError(false), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setSelectedFiles(files)
  }

  return (
    <section id="rfq" className="py-16 lg:py-20">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Request a Quote
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tell us about your project and we&apos;ll provide a detailed quote within 24 hours
            </p>
          </div>

          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Project Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      {...register("name")}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company *</Label>
                    <Input
                      id="company"
                      {...register("company")}
                      placeholder="Company name"
                    />
                    {errors.company && (
                      <p className="text-sm text-destructive">{errors.company.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder="your.email@company.com"
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive">{errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      {...register("phone")}
                      placeholder="Phone number"
                    />
                    {errors.phone && (
                      <p className="text-sm text-destructive">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                {/* Project Requirements */}
                <div className="space-y-2">
                  <Label htmlFor="message">Project Requirements *</Label>
                  <Textarea
                    id="message"
                    {...register("message")}
                    placeholder="Describe your project, including dimensions, tolerances, quantity, and any special requirements..."
                    rows={4}
                  />
                  {errors.message && (
                    <p className="text-sm text-destructive">{errors.message.message}</p>
                  )}
                </div>

                {/* Project Specifications */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="qty">Quantity Range *</Label>
                    <Select id="qty" {...register("qty")}>
                      <option value="">Select quantity</option>
                      {qtyOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                    {errors.qty && (
                      <p className="text-sm text-destructive">{errors.qty.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="material">Material *</Label>
                    <Select id="material" {...register("material")}>
                      <option value="">Select material</option>
                      {materialOptions.map((material) => (
                        <option key={material} value={material}>
                          {material}
                        </option>
                      ))}
                    </Select>
                    {errors.material && (
                      <p className="text-sm text-destructive">{errors.material.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="finish">Finish *</Label>
                    <Select id="finish" {...register("finish")}>
                      <option value="">Select finish</option>
                      {finishOptions.map((finish) => (
                        <option key={finish} value={finish}>
                          {finish}
                        </option>
                      ))}
                    </Select>
                    {errors.finish && (
                      <p className="text-sm text-destructive">{errors.finish.message}</p>
                    )}
                  </div>
                </div>

                {/* Target Date */}
                <div className="space-y-2">
                  <Label htmlFor="targetDate">Target Delivery Date *</Label>
                  <Input
                    id="targetDate"
                    type="date"
                    {...register("targetDate")}
                    min={new Date().toISOString().split('T')[0]}
                  />
                  {errors.targetDate && (
                    <p className="text-sm text-destructive">{errors.targetDate.message}</p>
                  )}
                </div>

                {/* File Upload */}
                <div className="space-y-2">
                  <Label htmlFor="files">Attach Files (Optional)</Label>
                  <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                    <p className="text-sm text-slate-600 mb-2">
                      Drop files here or click to browse
                    </p>
                    <p className="text-xs text-slate-500 mb-4">
                      Supported formats: STEP, STP, IGES, PDF, DWG (Max 10MB each)
                    </p>
                    <Input
                      id="files"
                      type="file"
                      multiple
                      accept=".step,.stp,.iges,.pdf,.dwg"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById('files')?.click()}
                    >
                      Choose Files
                    </Button>
                  </div>
                  
                  {selectedFiles.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Selected Files:</p>
                      <div className="space-y-1">
                        {selectedFiles.map((file, index) => (
                          <div key={index} className="flex items-center space-x-2 text-sm text-slate-600">
                            <FileText className="w-4 h-4" />
                            <span>{file.name}</span>
                            <span className="text-slate-400">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <p className="text-xs text-slate-500">
                    Note: Attach NDA if required. Files are for reference only in this iteration.
                  </p>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Submitting..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Submit RFQ
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Success Toast */}
      <Toast
        open={showSuccess}
        variant="success"
        onOpenChange={setShowSuccess}
      >
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded-full"></div>
          <span>RFQ submitted successfully! We&apos;ll get back to you within 24 hours.</span>
        </div>
      </Toast>

      {/* Error Toast */}
      <Toast
        open={showError}
        variant="error"
        onOpenChange={setShowError}
      >
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded-full"></div>
          <span>{errorMessage}</span>
        </div>
      </Toast>
    </section>
  )
}
