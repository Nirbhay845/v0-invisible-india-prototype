"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Filter,
  AlertCircle,
  TrendingUp,
  Zap,
  Clock,
  Brain,
  CheckCircle2,
  ShieldCheck,
  Activity,
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

const mockIssues = [
  {
    id: 1,
    type: "Pothole",
    location: "MG Road, Bangalore",
    severity: "High",
    priority: 95,
    status: "Pending",
    votes: 47,
    aiVerified: true,
    locationConfirmed: true,
  },
  {
    id: 2,
    type: "Broken Street Light",
    location: "Park Street, Kolkata",
    severity: "Medium",
    priority: 82,
    status: "In Progress",
    votes: 34,
    aiVerified: false,
    locationConfirmed: true,
  },
  {
    id: 3,
    type: "Garbage Accumulation",
    location: "Linking Road, Mumbai",
    severity: "High",
    priority: 89,
    status: "Pending",
    votes: 56,
    aiVerified: true,
    locationConfirmed: false,
  },
  {
    id: 4,
    type: "Unsafe Crossing",
    location: "Rajpath, Delhi",
    severity: "Critical",
    priority: 98,
    status: "Pending",
    votes: 72,
    aiVerified: true,
    locationConfirmed: true,
    isHighRisk: true,
  },
  {
    id: 5,
    type: "Water Leakage",
    location: "Anna Salai, Chennai",
    severity: "Medium",
    priority: 76,
    status: "Fixed",
    votes: 28,
    aiVerified: false,
    locationConfirmed: false,
  },
]

const aiInsights = [
  {
    id: 1,
    text: "Repeated road degradation detected in MG Road zone.",
    type: "trend",
  },
  {
    id: 2,
    text: "High pedestrian risk near Rajpath school area.",
    type: "risk",
  },
  {
    id: 3,
    text: "Likely cause for water leaks: aging drainage infrastructure in Sector 4.",
    type: "analysis",
  },
]

export default function DashboardPage() {
  const [severityFilter, setSeverityFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [viewMode, setViewMode] = useState<"pins" | "heatmap">("pins")

  const filteredIssues = mockIssues.filter((issue) => {
    if (severityFilter !== "all" && issue.severity !== severityFilter) return false
    if (statusFilter !== "all" && issue.status !== statusFilter) return false
    return true
  })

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

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "text-destructive"
      case "High":
        return "text-accent"
      case "Medium":
        return "text-muted-foreground"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2 text-foreground">City Dashboard</h1>
        <p className="text-muted-foreground mb-8">Real-time infrastructure issue tracking</p>

        {/* Top Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="relative overflow-hidden group hover-lift transition-fluid border-white/5 bg-white/[0.02]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <Activity className="h-6 w-6" />
                </div>
                <Badge variant="secondary" className="bg-secondary/10 text-secondary border-none animate-pulse">
                  Live
                </Badge>
              </div>
              <div className="text-3xl font-bold mb-1">124</div>
              <div className="text-sm text-muted-foreground font-medium">Total Issues Detected</div>
              <div className="mt-4 flex items-center gap-1 text-xs text-secondary">
                <TrendingUp className="h-3 w-3" />
                <span>12% increase from last week</span>
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group hover-lift transition-fluid border-white/5 bg-white/[0.02]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-destructive/10 p-2 rounded-lg text-destructive">
                  <Zap className="h-6 w-6" />
                </div>
                <Badge className="bg-destructive/10 text-destructive border-none">Urgent</Badge>
              </div>
              <div className="text-3xl font-bold mb-1">37</div>
              <div className="text-sm text-muted-foreground font-medium">Critical Zones</div>
              <div className="mt-4 flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3 w-3" />
                <span>Requires immediate attention</span>
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group hover-lift transition-fluid border-white/5 bg-white/[0.02]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-secondary/10 p-2 rounded-lg text-secondary">
                  <Clock className="h-6 w-6" />
                </div>
                <Badge variant="outline" className="border-secondary/20 text-secondary">
                  Optimized
                </Badge>
              </div>
              <div className="text-3xl font-bold mb-1">3.2 Days</div>
              <div className="text-sm text-muted-foreground font-medium">Avg Resolution Time</div>
              <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground">
                <CheckCircle2 className="h-3 w-3" />
                <span>Faster than municipal average</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-8">
            {/* Map Area */}
            <Card className="relative group">
              <CardContent className="p-0">
                <div className="bg-muted/30 h-[500px] rounded-lg flex items-center justify-center relative overflow-hidden transition-all duration-500">
                  {/* Heatmap Layer */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-700 ${viewMode === "heatmap" ? "opacity-100" : "opacity-0"}`}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,0,0,0.15)_0%,transparent_50%)] animate-pulse" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(255,165,0,0.15)_0%,transparent_40%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,0,0.1)_0%,transparent_60%)] animate-pulse [animation-delay:1s]" />
                  </div>

                  <div
                    className={`absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 transition-opacity duration-500 ${viewMode === "pins" ? "opacity-100" : "opacity-40"}`}
                  />

                  {/* View Toggle */}
                  <div className="absolute top-4 right-4 z-20 bg-background/80 backdrop-blur-sm p-2 rounded-lg border shadow-sm flex items-center gap-3">
                    <Label htmlFor="view-mode" className="text-xs font-semibold cursor-pointer">
                      {viewMode === "pins" ? "Pins" : "Heatmap"} View
                    </Label>
                    <Switch
                      id="view-mode"
                      checked={viewMode === "heatmap"}
                      onCheckedChange={(checked) => setViewMode(checked ? "heatmap" : "pins")}
                    />
                  </div>

                  <div className="relative z-10 text-center">
                    <MapPin
                      className={`h-16 w-16 mx-auto mb-4 text-primary transition-transform duration-500 ${viewMode === "heatmap" ? "scale-75 opacity-50" : "scale-100"}`}
                    />
                    <p className="text-muted-foreground font-medium">Interactive City Map</p>
                    <p className="text-sm text-muted-foreground mt-2">{mockIssues.length} Active Hotspots Detected</p>
                  </div>

                  {/* Mock pins with conditional visibility and pulsing for heatmap */}
                  <div
                    className={`absolute top-1/4 left-1/3 w-8 h-8 rounded-full transition-all duration-500 ${viewMode === "heatmap" ? "bg-destructive/40 scale-[2] blur-sm animate-pulse" : "bg-destructive scale-100"}`}
                  />
                  <div
                    className={`absolute top-1/2 right-1/3 w-6 h-6 rounded-full transition-all duration-500 ${viewMode === "heatmap" ? "bg-accent/40 scale-[3] blur-md animate-pulse [animation-delay:0.5s]" : "bg-accent scale-100"}`}
                  />
                  <div
                    className={`absolute bottom-1/3 left-1/2 w-4 h-4 rounded-full transition-all duration-500 ${viewMode === "heatmap" ? "bg-secondary/40 scale-[1.5] blur-sm" : "bg-secondary scale-100"}`}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Filters */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <label className="text-sm font-medium mb-2 block">Severity</label>
                    <Select value={severityFilter} onValueChange={setSeverityFilter}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Severities</SelectItem>
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex-1">
                    <label className="text-sm font-medium mb-2 block">Status</label>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Fixed">Fixed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Issues List */}
            <div className="space-y-4">
              {filteredIssues.map((issue) => (
                <Card
                  key={issue.id}
                  className="hover-lift transition-fluid border-white/5 bg-white/[0.01] hover:bg-white/[0.03]"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <AlertCircle className={`h-5 w-5 ${getSeverityColor(issue.severity)}`} />
                          <h3 className="font-bold text-lg">{issue.type}</h3>
                          {/* AI Badges */}
                          {issue.aiVerified && (
                            <Badge
                              variant="outline"
                              className="text-[10px] bg-primary/5 text-primary border-primary/20 flex gap-1 items-center uppercase tracking-wider"
                            >
                              <ShieldCheck className="h-3 w-3" /> AI Verified
                            </Badge>
                          )}
                          {issue.isHighRisk && (
                            <Badge
                              variant="outline"
                              className="text-[10px] bg-destructive/5 text-destructive border-destructive/20 flex gap-1 items-center uppercase tracking-wider font-bold"
                            >
                              <Zap className="h-3 w-3" /> High Risk
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                          <MapPin className="h-4 w-4" />
                          <span>{issue.location}</span>
                        </div>

                        <div className="space-y-2 max-w-xs">
                          <div className="flex justify-between text-[11px] font-semibold text-muted-foreground uppercase tracking-tight">
                            <span>Civic Priority Score</span>
                            <span>{issue.priority}/100</span>
                          </div>
                          <Progress value={issue.priority} className="h-1.5" />
                          <p className="text-[10px] text-muted-foreground italic">
                            Score generated via AI analysis + {issue.votes} local validations
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4">
                        <Badge className={`${getStatusColor(issue.status)} font-semibold px-3 py-1`}>
                          {issue.status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Side AI Insights Panel */}
          <div className="space-y-6">
            <Card className="border-primary/20 bg-primary/5 overflow-hidden">
              <CardHeader className="border-b border-primary/10 bg-primary/10 py-4">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-primary">
                  <Brain className="h-4 w-4" />
                  AI INSIGHTS
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                {aiInsights.map((insight) => (
                  <div key={insight.id} className="relative pl-4 border-l-2 border-primary/30">
                    <p className="text-sm font-medium leading-relaxed">{insight.text}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-primary" />
                      <span className="text-[10px] uppercase font-bold text-primary/70 tracking-widest">
                        Analysis Complete
                      </span>
                    </div>
                  </div>
                ))}
                <div className="pt-4 border-t border-primary/10">
                  <div className="flex items-center justify-between text-[10px] font-bold text-primary/60">
                    <span>SYSTEM STATUS</span>
                    <span className="flex items-center gap-1">
                      <div className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse" />
                      OPERATIONAL
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-bold">SYSTEM OVERVIEW</CardTitle>
              </CardHeader>
              <CardContent className="text-xs space-y-3 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Satellites Active</span>
                  <span className="font-mono text-foreground">04</span>
                </div>
                <div className="flex justify-between">
                  <span>IoT Nodes</span>
                  <span className="font-mono text-foreground">1,240</span>
                </div>
                <div className="flex justify-between">
                  <span>Civic Verifiers</span>
                  <span className="font-mono text-foreground">8.2k</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
