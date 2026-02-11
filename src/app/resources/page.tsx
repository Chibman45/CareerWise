
"use client"

import { NavBar } from "@/components/nav-bar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { 
  Search, 
  BookOpen, 
  Video, 
  FileText, 
  ExternalLink, 
  Filter,
  GraduationCap,
  Star,
  Clock
} from "lucide-react"
import Image from "next/image"

export default function ResourcesPage() {
  const categories = ["All", "UX Design", "Product Management", "Software Development", "Soft Skills", "Data Science"]
  
  const resources = [
    {
      title: "Google UX Design Professional Certificate",
      provider: "Coursera",
      type: "Course",
      category: "UX Design",
      duration: "6 Months",
      rating: 4.8,
      image: "https://picsum.photos/seed/ux/400/225",
      free: false
    },
    {
      title: "Product Management Foundations",
      provider: "LinkedIn Learning",
      type: "Video",
      category: "Product Management",
      duration: "2.5 Hours",
      rating: 4.6,
      image: "https://picsum.photos/seed/pm/400/225",
      free: true
    },
    {
      title: "Advanced React Patterns",
      provider: "Frontend Masters",
      type: "Course",
      category: "Software Development",
      duration: "8 Hours",
      rating: 4.9,
      image: "https://picsum.photos/seed/react/400/225",
      free: false
    },
    {
      title: "The Art of Stakeholder Management",
      provider: "CareerWise Articles",
      type: "Article",
      category: "Soft Skills",
      duration: "15 Min Read",
      rating: 4.5,
      image: "https://picsum.photos/seed/soft/400/225",
      free: true
    },
    {
      title: "Data Visualization with Python",
      provider: "Udacity",
      type: "Course",
      category: "Data Science",
      duration: "3 Months",
      rating: 4.7,
      image: "https://picsum.photos/seed/data/400/225",
      free: false
    },
    {
      title: "Interaction Design Specialization",
      provider: "UC San Diego",
      type: "Course",
      category: "UX Design",
      duration: "10 Months",
      rating: 4.9,
      image: "https://picsum.photos/seed/ixd/400/225",
      free: false
    }
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      <main className="flex-1 container mx-auto px-4 py-12 space-y-12">
        <header className="space-y-4 max-w-3xl">
          <h1 className="text-4xl font-headline font-bold text-primary">Learning Hub</h1>
          <p className="text-lg text-muted-foreground">
            Explore our curated library of world-class resources to help you bridge your skill gaps and advance your career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search courses, articles, workshops..." className="pl-10 h-10" />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" /> Filter
            </Button>
          </div>
        </header>

        <Tabs defaultValue="All" className="space-y-8">
          <TabsList className="bg-muted/50 p-1 h-auto flex-wrap">
            {categories.map(cat => (
              <TabsTrigger key={cat} value={cat} className="px-6 py-2">
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="All" className="mt-0">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {resources.map((res, i) => (
                <Card key={i} className="group overflow-hidden border-primary/5 hover:border-accent/50 transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <Image 
                      src={res.image} 
                      alt={res.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge className={res.free ? "bg-green-500" : "bg-primary"}>
                        {res.free ? "Free" : "Premium"}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                      <span className="flex items-center gap-1">
                        {res.type === 'Course' && <GraduationCap className="h-3 w-3" />}
                        {res.type === 'Video' && <Video className="h-3 w-3" />}
                        {res.type === 'Article' && <FileText className="h-3 w-3" />}
                        {res.type}
                      </span>
                      <span>•</span>
                      <span>{res.provider}</span>
                    </div>
                    <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">
                      {res.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-accent font-bold">
                        <Star className="h-4 w-4 fill-current" />
                        {res.rating}
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {res.duration}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button className="w-full gap-2" variant="outline">
                      View Details <ExternalLink className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          {/* Other tabs would filter the list above */}
          {categories.slice(1).map(cat => (
             <TabsContent key={cat} value={cat}>
                <div className="text-center py-24 bg-muted/20 rounded-3xl border border-dashed">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-bold">More {cat} resources coming soon!</h3>
                  <p className="text-muted-foreground">We are constantly updating our library with new content.</p>
                </div>
             </TabsContent>
          ))}
        </Tabs>

        <section className="bg-primary rounded-3xl p-8 md:p-12 text-primary-foreground">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-headline font-bold">Personalized Recommendations</h2>
              <p className="text-primary-foreground/80">
                Want resources tailored specifically to your skill gap analysis? Our AI can scan thousands of providers to find exactly what you need.
              </p>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <a href="/assessment">Start AI Analysis</a>
              </Button>
            </div>
            <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/ai-res/800/600" 
                alt="AI Learning"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
