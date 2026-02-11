
"use client"

import { useEffect, useState, use } from "react"
import { NavBar } from "@/components/nav-bar"
import { skillGapAnalysis, SkillGapAnalysisOutput } from "@/ai/flows/skill-gap-analysis"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  CircleCheck, 
  CircleDashed, 
  BookOpen, 
  ExternalLink, 
  Clock, 
  ChevronRight,
  Lightbulb,
  AlertTriangle
} from "lucide-react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"

// Mock Career skill requirements for the analysis
const CAREER_REQUIREMENTS: Record<string, string[]> = {
  "Senior UX Designer": ["Figma", "User Research", "Interaction Design", "Prototyping", "A/B Testing", "Visual Design"],
  "Product Manager": ["Agile", "Market Research", "Roadmapping", "Stakeholder Management", "Data Analytics", "Strategy"],
  "Full Stack Developer": ["React", "Node.js", "SQL", "TypeScript", "System Design", "Cloud Architecture"],
}

export default function RoadmapPage({ params }: { params: Promise<{ careerName: string }> }) {
  const { careerName } = use(params)
  const decodedCareerName = decodeURIComponent(careerName)
  const searchParams = useSearchParams()
  const userSkills = JSON.parse(searchParams.get("skills") || "[]")
  
  const [loading, setLoading] = useState(true)
  const [gapAnalysis, setGapAnalysis] = useState<SkillGapAnalysisOutput | null>(null)

  useEffect(() => {
    async function analyze() {
      const requiredSkills = CAREER_REQUIREMENTS[decodedCareerName] || ["Problem Solving", "Communication", "Leadership", "Technical Proficiency"]
      const analysis = await skillGapAnalysis({
        userSkills,
        requiredSkills,
        careerName: decodedCareerName
      })
      setGapAnalysis(analysis)
      setLoading(false)
    }
    analyze()
  }, [decodedCareerName, userSkills])

  const roadmapPhases = [
    {
      title: "Phase 1: Foundations",
      duration: "1-2 Months",
      milestones: [
        "Master the basic tools and software",
        "Understand fundamental principles and theories",
        "Complete 3 introductory certified courses"
      ],
      status: "active"
    },
    {
      title: "Phase 2: Specialty Development",
      duration: "3-5 Months",
      milestones: [
        "Focus on niche-specific skills",
        "Build 2 comprehensive case studies",
        "Participate in community workshops"
      ],
      status: "pending"
    },
    {
      title: "Phase 3: Portfolio & Real-world Application",
      duration: "2-3 Months",
      milestones: [
        "Finalize professional portfolio",
        "Engage in freelance or collaborative projects",
        "Start targeted networking in the industry"
      ],
      status: "pending"
    },
    {
      title: "Phase 4: Job Search & Optimization",
      duration: "Ongoing",
      milestones: [
        "Interview preparation and mock sessions",
        "Resume and LinkedIn optimization",
        "Securing a high-growth role"
      ],
      status: "pending"
    }
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-3">
          
          <div className="lg:col-span-2 space-y-8">
            <header className="space-y-2">
              <h1 className="text-4xl font-headline font-bold text-primary">{decodedCareerName} Roadmap</h1>
              <p className="text-muted-foreground text-lg">Your step-by-step journey to transition into this career successfully.</p>
            </header>

            <div className="space-y-6">
              {roadmapPhases.map((phase, i) => (
                <div key={phase.title} className="relative pl-8 border-l-2 border-primary/20 pb-8 last:pb-0">
                  <div className={`absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-white ${phase.status === 'active' ? 'bg-accent animate-pulse scale-125' : 'bg-muted'}`} />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-headline font-bold text-primary">{phase.title}</h3>
                      <Badge variant={phase.status === 'active' ? 'default' : 'secondary'} className={phase.status === 'active' ? 'bg-accent text-accent-foreground' : ''}>
                        {phase.duration}
                      </Badge>
                    </div>
                    <Card className={`border-primary/5 ${phase.status === 'active' ? 'ring-2 ring-accent/30' : ''}`}>
                      <CardContent className="pt-6">
                        <ul className="space-y-3">
                          {phase.milestones.map((milestone, j) => (
                            <li key={j} className="flex items-start gap-3">
                              <CircleDashed className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                              <span className="text-muted-foreground">{milestone}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <Card className="border-accent/20 bg-accent/5">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-accent" />
                  <CardTitle className="font-headline">AI Skill Gap Analysis</CardTitle>
                </div>
                <CardDescription>How you measure up for this role today.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {loading ? (
                  <div className="space-y-4">
                    <div className="h-4 w-full bg-muted animate-pulse rounded" />
                    <div className="h-4 w-5/6 bg-muted animate-pulse rounded" />
                    <div className="h-4 w-full bg-muted animate-pulse rounded" />
                  </div>
                ) : gapAnalysis && (
                  <>
                    <div className="space-y-3">
                      <p className="text-sm font-bold flex items-center gap-2">
                        <CircleCheck className="h-4 w-4 text-green-500" />
                        Matched Skills ({gapAnalysis.matchingSkills.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {gapAnalysis.matchingSkills.map(skill => (
                          <Badge key={skill} variant="secondary" className="bg-green-100 text-green-700 border-green-200">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm font-bold flex items-center gap-2 text-destructive">
                        <AlertTriangle className="h-4 w-4" />
                        Gaps to Fill ({gapAnalysis.missingSkills.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {gapAnalysis.missingSkills.map(skill => (
                          <Badge key={skill} variant="outline" className="text-destructive border-destructive/20 bg-destructive/5">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Recommended Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { title: `${decodedCareerName} Masterclass`, platform: "Coursera", price: "Free Enrollment" },
                  { title: "Advanced Industry Patterns", platform: "Udemy", price: "$12.99" },
                  { title: "Network Like a Pro", platform: "CareerWise", price: "Premium" }
                ].map((res, i) => (
                  <div key={i} className="group p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold group-hover:text-primary transition-colors">{res.title}</h4>
                        <p className="text-xs text-muted-foreground">{res.platform} • {res.price}</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                ))}
                <Button className="w-full mt-4" variant="outline" asChild>
                  <Link href="/resources">Browse All Resources</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  )
}
