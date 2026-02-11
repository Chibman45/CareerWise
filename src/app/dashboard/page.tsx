
"use client"

import { NavBar } from "@/components/nav-bar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  BarChart, 
  BookOpen, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Trophy, 
  TrendingUp,
  Briefcase
} from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  const readinessScore = 78
  const savedCareers = [
    { name: "Senior UX Designer", compatibility: 92, progress: 65, nextMilestone: "Complete Portfolio Review" },
    { name: "Product Manager", compatibility: 85, progress: 40, nextMilestone: "Agile Certification" },
    { name: "Full Stack Developer", compatibility: 74, progress: 20, nextMilestone: "React Advanced Patterns" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <NavBar />
      <main className="flex-1 container mx-auto p-4 md:p-8 space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">Welcome back, Alex</h1>
            <p className="text-muted-foreground">You are on your way to a career shift. Keep going!</p>
          </div>
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/assessment">Retake Assessment</Link>
          </Button>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-primary/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Readiness Score</CardTitle>
              <Trophy className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{readinessScore}%</div>
              <Progress value={readinessScore} className="mt-2" />
              <p className="mt-2 text-xs text-muted-foreground">+5% from last month</p>
            </CardContent>
          </Card>
          <Card className="border-primary/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skills Mastered</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12 / 18</div>
              <p className="mt-1 text-xs text-muted-foreground">3 new skills this week</p>
            </CardContent>
          </Card>
          <Card className="border-primary/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hours Learned</CardTitle>
              <Clock className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">42.5h</div>
              <p className="mt-1 text-xs text-muted-foreground">Focused on UX Design</p>
            </CardContent>
          </Card>
          <Card className="border-primary/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Roadmap</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">UX Design</div>
              <Badge variant="secondary" className="mt-1">Phase 2: Specialty</Badge>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-headline">Saved Careers & Progress</CardTitle>
                  <CardDescription>Track your journey towards these recommended roles.</CardDescription>
                </div>
                <Briefcase className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {savedCareers.map((career, i) => (
                  <div key={i} className="flex flex-col gap-3 p-4 rounded-xl border bg-muted/20 hover:bg-muted/40 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <h4 className="font-bold text-primary">{career.name}</h4>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
                            {career.compatibility}% Compatibility
                          </Badge>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/roadmap/${encodeURIComponent(career.name)}`}>View Roadmap</Link>
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Overall Progress</span>
                        <span className="font-medium">{career.progress}%</span>
                      </div>
                      <Progress value={career.progress} className="h-2" />
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> Next: {career.nextMilestone}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Recent Learning</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { title: "Introduction to Figma", provider: "Coursera", date: "2 days ago", icon: BookOpen },
                { title: "Agile Methodologies", provider: "LinkedIn Learning", date: "5 days ago", icon: BookOpen },
                { title: "User Interview Basics", provider: "CareerWise Library", date: "1 week ago", icon: BookOpen }
              ].map((course, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="mt-1 h-8 w-8 rounded bg-primary/5 flex items-center justify-center text-primary">
                    <course.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold">{course.title}</h5>
                    <p className="text-xs text-muted-foreground">{course.provider}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">{course.date}</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4" asChild>
                <Link href="/resources">Browse Resources</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
