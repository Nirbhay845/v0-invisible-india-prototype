"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AlertCircle, Clock, MapPin } from "lucide-react"

const mockGovernmentData = [
  {
    id: 1,
    issue: "Unsafe Crossing",
    location: "Rajpath, Delhi",
    priority: 98,
    timePending: "3 days",
    status: "Received",
  },
  { id: 2, issue: "Pothole", location: "MG Road, Bangalore", priority: 95, timePending: "5 days", status: "Received" },
  {
    id: 3,
    issue: "Garbage Accumulation",
    location: "Linking Road, Mumbai",
    priority: 89,
    timePending: "2 days",
    status: "In Progress",
  },
  {
    id: 4,
    issue: "Broken Street Light",
    location: "Park Street, Kolkata",
    priority: 82,
    timePending: "7 days",
    status: "In Progress",
  },
  {
    id: 5,
    issue: "Water Leakage",
    location: "Anna Salai, Chennai",
    priority: 76,
    timePending: "14 days",
    status: "Fixed",
  },
]

export default function GovernmentPage() {
  const [issues, setIssues] = useState(mockGovernmentData)

  const updateStatus = (id: number, newStatus: string) => {
    setIssues(issues.map((issue) => (issue.id === id ? { ...issue, status: newStatus } : issue)))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Fixed":
        return "bg-secondary text-secondary-foreground"
      case "In Progress":
        return "bg-accent text-accent-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getPriorityColor = (priority: number) => {
    if (priority >= 90) return "text-destructive font-bold"
    if (priority >= 80) return "text-accent font-semibold"
    return "text-foreground"
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-foreground">Government Dashboard</h1>
          <p className="text-muted-foreground">Issue management and tracking system</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-foreground mb-1">
                {issues.filter((i) => i.status === "Received").length}
              </div>
              <div className="text-sm text-muted-foreground">Pending Review</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-accent mb-1">
                {issues.filter((i) => i.status === "In Progress").length}
              </div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-secondary mb-1">
                {issues.filter((i) => i.status === "Fixed").length}
              </div>
              <div className="text-sm text-muted-foreground">Resolved</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary mb-1">
                {Math.round(issues.reduce((acc, i) => acc + i.priority, 0) / issues.length)}
              </div>
              <div className="text-sm text-muted-foreground">Avg Priority</div>
            </CardContent>
          </Card>
        </div>

        {/* Issues Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              All Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Issue</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="text-center">Priority</TableHead>
                    <TableHead className="text-center">Time Pending</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {issues.map((issue) => (
                    <TableRow key={issue.id}>
                      <TableCell className="font-medium">{issue.issue}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          {issue.location}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className={getPriorityColor(issue.priority)}>{issue.priority}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          {issue.timePending}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={getStatusColor(issue.status)}>{issue.status}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Select value={issue.status} onValueChange={(value) => updateStatus(issue.id, value)}>
                          <SelectTrigger className="w-[140px] mx-auto">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Received">Received</SelectItem>
                            <SelectItem value="In Progress">In Progress</SelectItem>
                            <SelectItem value="Fixed">Fixed</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
