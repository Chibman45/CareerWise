
"use client"

import { NavBar } from "@/components/nav-bar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Edit3, Mail, MapPin, GraduationCap, Link as LinkIcon, Loader2 } from "lucide-react"
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase/provider"
import { doc } from "firebase/firestore"
import Link from "next/link"

export default function Profile() {
  const { user, isUserLoading } = useUser()
  const firestore = useFirestore()
  
  const userRef = useMemoFirebase(() => {
    return user ? doc(firestore, "users", user.uid) : null
  }, [user, firestore])

  const { data: profile, isLoading: isProfileLoading } = useDoc(userRef)

  if (isUserLoading || isProfileLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <NavBar />
        <main className="flex-1 flex items-center justify-center p-4 text-center">
          <Card className="max-w-md w-full p-8 border-dashed">
            <h2 className="text-2xl font-bold mb-4">Please log in to view your profile</h2>
            <Button asChild><Link href="/login">Go to Login</Link></Button>
          </Card>
        </main>
      </div>
    )
  }

  // Fallback for visual consistency if Firestore profile doesn't exist yet
  const displayProfile = {
    name: user.displayName || user.email?.split('@')[0] || "User",
    role: profile?.preferences || "Setting up path...",
    location: "Global",
    email: user.email,
    education: profile?.education || "Not specified",
    skills: profile?.skills || [],
    interests: profile?.interests || [],
    avatar: user.photoURL || `https://picsum.photos/seed/${user.uid}/100/100`
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-8">
          <Card className="relative overflow-hidden border-primary/10 shadow-lg">
            <div className="h-32 bg-primary/10" />
            <CardContent className="relative px-8 pb-8 -mt-12">
              <div className="flex flex-col md:flex-row items-end gap-6">
                <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                  <AvatarImage src={displayProfile.avatar} />
                  <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                    {displayProfile.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1 mb-2">
                  <h1 className="text-3xl font-headline font-bold text-primary">{displayProfile.name}</h1>
                  <p className="text-muted-foreground font-medium">{displayProfile.role}</p>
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
                        <Mail className="h-4 w-4" /> {displayProfile.email}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" /> {displayProfile.location}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <GraduationCap className="h-4 w-4" /> {displayProfile.education}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">My Skill Set</h3>
                    <div className="flex flex-wrap gap-2">
                      {displayProfile.skills.length > 0 ? displayProfile.skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="px-3 py-1 bg-primary/5 text-primary">
                          {skill}
                        </Badge>
                      )) : (
                        <p className="text-sm text-muted-foreground">No skills added yet.</p>
                      )}
                      <Button variant="ghost" size="sm" className="h-7 text-xs text-accent" asChild>
                        <Link href="/assessment">+ Add Skill</Link>
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Passions & Interests</h3>
                    <div className="flex flex-wrap gap-2">
                      {displayProfile.interests.length > 0 ? displayProfile.interests.map(interest => (
                        <Badge key={interest} variant="outline" className="px-3 py-1 border-accent text-accent">
                          {interest}
                        </Badge>
                      )) : (
                        <p className="text-sm text-muted-foreground">No interests added yet.</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Quick Actions</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Button variant="outline" className="justify-start gap-2 h-12" asChild>
                        <Link href="/assessment"><Edit3 className="h-4 w-4" /> Redo Career Assessment</Link>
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
