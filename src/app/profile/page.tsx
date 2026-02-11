
"use client"

import { NavBar } from "@/components/nav-bar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Edit3, Mail, MapPin, GraduationCap, Link as LinkIcon } from "lucide-react"

export default function Profile() {
  const profile = {
    name: "Alex Johnson",
    role: "Aspiring UX Designer",
    location: "San Francisco, CA",
    email: "alex.j@example.com",
    education: "B.A. in Psychology, State University",
    skills: ["Empathy", "User Research", "Storytelling", "Adobe Suite", "HTML/CSS", "Public Speaking"],
    interests: ["Mental Health Tech", "Accessible Design", "Sustainability"],
    avatar: "https://picsum.photos/seed/alex/100/100"
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-8">
          <Card className="relative overflow-hidden border-primary/10">
            <div className="h-32 bg-primary/10" />
            <CardContent className="relative px-8 pb-8 -mt-12">
              <div className="flex flex-col md:flex-row items-end gap-6">
                <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                  <AvatarImage src={profile.avatar} />
                  <AvatarFallback>AJ</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1 mb-2">
                  <h1 className="text-3xl font-headline font-bold text-primary">{profile.name}</h1>
                  <p className="text-muted-foreground font-medium">{profile.role}</p>
                </div>
                <Button className="mb-2 bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                  <Edit3 className="h-4 w-4" /> Edit Profile
                </Button>
              </div>

              <div className="mt-8 grid gap-8 md:grid-cols-3">
                <div className="md:col-span-1 space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Contact</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Mail className="h-4 w-4" /> {profile.email}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" /> {profile.location}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <GraduationCap className="h-4 w-4" /> {profile.education}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">My Skill Set</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="px-3 py-1 bg-primary/5 text-primary">
                          {skill}
                        </Badge>
                      ))}
                      <Button variant="ghost" size="sm" className="h-7 text-xs text-accent">
                        + Add Skill
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Passions & Interests</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.interests.map(interest => (
                        <Badge key={interest} variant="outline" className="px-3 py-1 border-accent text-accent">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Quick Actions</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Button variant="outline" className="justify-start gap-2 h-12" asChild>
                        <a href="/assessment"><Edit3 className="h-4 w-4" /> Redo Career Assessment</a>
                      </Button>
                      <Button variant="outline" className="justify-start gap-2 h-12">
                        <LinkIcon className="h-4 w-4" /> Sync LinkedIn Data
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
