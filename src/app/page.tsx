
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BrainCircuit, Rocket, Target, Zap } from "lucide-react"
import { NavBar } from "@/components/nav-bar"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-career')

  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 lg:py-32">
          <div className="container relative z-10 mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
                  <span className="mr-2 rounded-full bg-accent px-2 py-0.5 text-accent-foreground">New</span>
                  AI-Powered Career Roadmaps are here
                </div>
                <h1 className="text-5xl font-headline font-bold leading-tight tracking-tighter text-primary md:text-7xl">
                  Your Path to a <br />
                  <span className="text-accent italic underline decoration-primary decoration-4 underline-offset-8">Purposeful</span> Career.
                </h1>
                <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
                  Harness the power of AI to analyze your skills, identify gaps, and navigate a phase-by-phase roadmap to your dream role.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button size="lg" asChild className="h-14 px-8 text-lg font-semibold">
                    <Link href="/assessment">
                      Start Assessment <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild className="h-14 px-8 text-lg font-semibold border-primary/20">
                    <Link href="/dashboard">View Demo Dashboard</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-primary/5 blur-2xl" />
                <div className="relative overflow-hidden rounded-3xl border border-primary/10 bg-background shadow-2xl shadow-primary/20">
                  {heroImage && (
                    <Image
                      src={heroImage.imageUrl}
                      alt={heroImage.description}
                      width={1200}
                      height={800}
                      className="w-full h-auto object-cover"
                      priority
                      data-ai-hint={heroImage.imageHint}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-primary py-24 text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-headline font-bold md:text-4xl lg:text-5xl">Features Designed for Growth</h2>
              <p className="mx-auto mt-4 max-w-[800px] text-primary-foreground/70">
                Our tools combine advanced data science with professional career coaching methodologies.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "AI Analysis",
                  description: "Deep-dive into your skill set using GenAI to find the best market fits.",
                  icon: BrainCircuit
                },
                {
                  title: "Targeted Goals",
                  description: "Define exactly where you want to go with interest-based profiling.",
                  icon: Target
                },
                {
                  title: "Skill Gap Analysis",
                  description: "Understand exactly what skills you're missing for your dream role.",
                  icon: Zap
                },
                {
                  title: "Dynamic Roadmaps",
                  description: "Get a step-by-step plan with resources and realistic timelines.",
                  icon: Rocket
                }
              ].map((feature, i) => (
                <div key={i} className="group relative overflow-hidden rounded-2xl bg-white/5 p-8 transition-all hover:bg-white/10">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-headline font-bold">{feature.title}</h3>
                  <p className="text-primary-foreground/60">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="relative overflow-hidden rounded-3xl bg-accent p-12 text-center text-accent-foreground md:p-24">
              <div className="relative z-10 mx-auto max-w-[800px] space-y-8">
                <h2 className="text-4xl font-headline font-bold md:text-6xl">Ready to take the next step?</h2>
                <p className="text-lg md:text-xl">
                  Join over 10,000+ professionals who have found their path with CareerWise.
                </p>
                <Button size="lg" variant="default" asChild className="h-16 px-12 text-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/assessment">Start Free Assessment</Link>
                </Button>
              </div>
              <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10" />
              <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/10" />
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t bg-muted/50 py-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 CareerWise Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
