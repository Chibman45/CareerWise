
"use client"

import { useEffect, useState, use } from "react"
import { NavBar } from "@/components/nav-bar"
import { getCareerRecommendations, CareerRecommendationOutput } from "@/ai/flows/ai-career-recommendation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Sparkles, ArrowRight, TrendingUp, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

export default function Recommendations() {
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [recommendations, setRecommendations] = useState<CareerRecommendationOutput>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const education = searchParams.get("education") || ""
        const skills = JSON.parse(searchParams.get("skills") || "[]")
        const interests = JSON.parse(searchParams.get("interests") || "[]")
        const preferences = searchParams.get("preferences") || ""

        if (!education) {
          setError("Incomplete profile data. Please go back and complete the assessment.")
          setLoading(false)
          return
        }

        const results = await getCareerRecommendations({
          education,
          skills,
          interests,
          preferences
        })

        setRecommendations(results)
      } catch (err) {
        console.error(err)
        setError("Failed to generate recommendations. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [searchParams])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <NavBar />
        <div className="container mx-auto px-4 py-12 space-y-8">
          <div className="space-y-2 text-center">
            <h1 className="text-4xl font-headline font-bold text-primary animate-pulse">Analyzing your profile...</h1>
            <p className="text-muted-foreground">Our AI is finding the best career matches for your unique skill set.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map(i => (
              <Card key={i} className="border-primary/10">
                <CardHeader><Skeleton className="h-8 w-3/4" /></CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <NavBar />
        <div className="container mx-auto px-4 py-24 text-center space-y-6">
          <AlertCircle className="h-16 w-16 text-destructive mx-auto" />
          <h1 className="text-3xl font-headline font-bold">{error}</h1>
          <Button asChild><Link href="/assessment">Go back to Assessment</Link></Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="space-y-12">
          <header className="space-y-4 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              <Sparkles className="h-4 w-4" />
              Top AI Recommended Careers
            </div>
            <h1 className="text-4xl font-headline font-bold text-primary md:text-5xl">Your Future Starts Here</h1>
            <p className="text-lg text-muted-foreground">
              Based on your unique combination of skills in <strong>{JSON.parse(searchParams.get("skills") || "[]").slice(0, 3).join(", ")}</strong> and interests in <strong>{JSON.parse(searchParams.get("interests") || "[]").slice(0, 2).join(", ")}</strong>.
            </p>
          </header>

          <div className="grid gap-8 md:grid-cols-3">
            {recommendations.map((career, i) => (
              <Card key={i} className={`relative flex flex-col border-primary/10 hover:border-accent transition-all duration-300 shadow-lg ${i === 0 ? 'scale-105 z-10 shadow-accent/20' : ''}`}>
                {i === 0 && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    Best Match
                  </div>
                )}
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="bg-primary/5 text-primary">Compatibility</Badge>
                    <span className="text-2xl font-headline font-bold text-accent">{career.compatibilityScore}%</span>
                  </div>
                  <CardTitle className="text-2xl font-headline font-bold text-primary leading-tight">
                    {career.careerName}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-primary/70 uppercase tracking-tighter">Why this career?</p>
                    <p className="text-muted-foreground leading-relaxed">{career.reason}</p>
                  </div>
                  <div className="pt-4 border-t flex items-center gap-2 text-primary font-medium text-sm">
                    <TrendingUp className="h-4 w-4" />
                    Market demand: High
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold" asChild>
                    <Link href={`/roadmap/${encodeURIComponent(career.careerName)}?skills=${searchParams.get("skills")}`}>
                      Explore Roadmap <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="bg-muted/30 rounded-3xl p-8 text-center max-w-4xl mx-auto border">
            <h3 className="text-xl font-headline font-bold mb-4">Not satisfied with these results?</h3>
            <p className="text-muted-foreground mb-6">You can refine your profile by adding more specific skills or adjusting your interests.</p>
            <Button variant="outline" asChild>
              <Link href="/assessment">Refine Profile</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
