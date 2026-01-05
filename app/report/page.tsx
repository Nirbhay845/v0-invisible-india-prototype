"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Upload, CheckCircle, MapPin, Camera } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const issueTypes = [
  "Pothole",
  "Broken Street Light",
  "Garbage Accumulation",
  "Unsafe Crossing",
  "Broken Footpath",
  "Water Leakage",
]

export default function ReportPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [detectedIssue, setDetectedIssue] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedImage(reader.result as string)
        // Mock AI detection
        setTimeout(() => {
          const randomIssue = issueTypes[Math.floor(Math.random() * issueTypes.length)]
          setDetectedIssue(randomIssue)
        }, 1000)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = () => {
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="container mx-auto px-4 py-16">
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="pt-12 pb-12">
              <div className="rounded-full bg-secondary/10 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-foreground">Issue Reported Successfully!</h2>
              <p className="text-muted-foreground mb-2">AI verified issue. Awaiting local validation.</p>
              <p className="text-sm text-muted-foreground mb-6">
                Your report will be reviewed by the community and sent to local authorities.
              </p>
              <Button
                onClick={() => {
                  setSubmitted(false)
                  setSelectedImage(null)
                  setDetectedIssue(null)
                }}
              >
                Report Another Issue
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-2 text-foreground">Report an Issue</h1>
          <p className="text-muted-foreground mb-8">Help us identify and fix infrastructure problems</p>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Upload Image</CardTitle>
              <CardDescription>Take or upload a photo of the issue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                {!selectedImage ? (
                  <label className="cursor-pointer block">
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    <Camera className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-2">Click to upload or take a photo</p>
                    <Button type="button" variant="outline" size="sm">
                      <Upload className="mr-2 h-4 w-4" />
                      Choose File
                    </Button>
                  </label>
                ) : (
                  <div>
                    <img
                      src={selectedImage || "/placeholder.svg"}
                      alt="Uploaded issue"
                      className="max-h-64 mx-auto rounded-lg mb-4"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedImage(null)
                        setDetectedIssue(null)
                      }}
                    >
                      Change Image
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {detectedIssue && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>AI Detection Result</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                  <span className="text-muted-foreground">Issue Type:</span>
                  <Badge variant="secondary" className="text-sm">
                    {detectedIssue}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Location</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Auto-detected: Connaught Place, New Delhi</span>
              </div>
            </CardContent>
          </Card>

          <Button className="w-full" size="lg" onClick={handleSubmit} disabled={!selectedImage || !detectedIssue}>
            Submit Report
          </Button>
        </div>
      </div>
    </div>
  )
}
