
"use client"

import { useState } from "react"
import { NavBar } from "@/components/nav-bar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { useUser, useFirestore, useMemoFirebase } from "@/firebase/provider"
import { doc } from "firebase/firestore"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { useToast } from "@/hooks/use-toast"

const STEPS = 4

export default function Assessment() {
  const router = useRouter()
  const { user } = useUser()
  const firestore = useFirestore()
  const { toast } = useToast()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    education: "",
    skills: [] as string[],
    interests: [] as string[],
    preferences: "",
    otherSkills: "",
    otherInterests: ""
  })

  const handleNext = () => {
    if (step < STEPS) setStep(step + 1)
    else handleSubmit()
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const toggleItem = (list: 'skills' | 'interests', item: string) => {
    setFormData(prev => ({
      ...prev,
      [list]: prev[list].includes(item) 
        ? prev[list].filter(i => i !== item) 
        : [...prev[list], item]
    }))
  }

  const handleSubmit = () => {
    const finalSkills = [...formData.skills, ...formData.otherSkills.split(',').map(s => s.trim())].filter(Boolean)
    const finalInterests = [...formData.interests, ...formData.otherInterests.split(',').map(i => i.trim())].filter(Boolean)
    
    // Save to Firestore if logged in
    if (user) {
      const userRef = doc(firestore, "users", user.uid)
      setDocumentNonBlocking(userRef, {
        id: user.uid,
        email: user.email,
        education: formData.education,
        skills: finalSkills,
        interests: finalInterests,
        preferences: formData.preferences,
        updatedAt: new Date().toISOString()
      }, { merge: true })
      
      toast({
        title: "Profile Updated",
        description: "Your assessment data has been saved to your profile.",
      })
    }

    const query = new URLSearchParams({
      education: formData.education,
      skills: JSON.stringify(finalSkills),
      interests: JSON.stringify(finalInterests),
      preferences: formData.preferences
    }).toString()

    router.push(`/recommendations?${query}`)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      <main className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center">
        <div className="w-full max-w-2xl space-y-8">
          <div className="space-y-2 text-center">
            <h1 className="text-4xl font-headline font-bold text-primary">Career Assessment</h1>
            <p className="text-muted-foreground">Tell us about yourself so we can find your perfect path.</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium text-muted-foreground">
              <span>Step {step} of {STEPS}</span>
              <span>{Math.round((step / STEPS) * 100)}% Complete</span>
            </div>
            <Progress value={(step / STEPS) * 100} className="h-2" />
          </div>

          <Card className="border-primary/10 shadow-xl">
            <CardHeader>
              <CardTitle className="font-headline">
                {step === 1 && "Educational Background"}
                {step === 2 && "Core Skills"}
                {step === 3 && "Personal Interests"}
                {step === 4 && "Career Preferences"}
              </CardTitle>
              <CardDescription>
                {step === 1 && "What's your highest level of education?"}
                {step === 2 && "Select the skills you currently possess."}
                {step === 3 && "What are you passionate about?"}
                {step === 4 && "What are you looking for in a job?"}
              </CardDescription>
            </CardHeader>
            <CardContent className="min-h-[300px]">
              {step === 1 && (
                <div className="space-y-4">
                  <Select 
                    onValueChange={(val) => setFormData({...formData, education: val})}
                    defaultValue={formData.education}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select Education Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high-school">High School</SelectItem>
                      <SelectItem value="associate">Associate Degree</SelectItem>
                      <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                      <SelectItem value="master">Master's Degree</SelectItem>
                      <SelectItem value="phd">PhD / Doctorate</SelectItem>
                      <SelectItem value="self-taught">Self-Taught / Bootcamp</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    {["Writing", "Coding", "Design", "Marketing", "Project Management", "Data Analysis", "Public Speaking", "Sales"].map((skill) => (
                      <div key={skill} className="flex items-center space-x-2 p-2 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                           onClick={() => toggleItem('skills', skill)}>
                        <Checkbox checked={formData.skills.includes(skill)} />
                        <Label className="cursor-pointer">{skill}</Label>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="other-skills">Other Skills (comma separated)</Label>
                    <Input 
                      id="other-skills" 
                      placeholder="e.g. Python, Spanish, Photoshop" 
                      value={formData.otherSkills}
                      onChange={(e) => setFormData({...formData, otherSkills: e.target.value})}
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    {["Technology", "Healthcare", "Art & Design", "Science", "Social Impact", "Environment", "Business", "Sports"].map((interest) => (
                      <div key={interest} className="flex items-center space-x-2 p-2 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                           onClick={() => toggleItem('interests', interest)}>
                        <Checkbox checked={formData.interests.includes(interest)} />
                        <Label className="cursor-pointer">{interest}</Label>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="other-interests">Other Interests</Label>
                    <Input 
                      id="other-interests" 
                      placeholder="e.g. Space Travel, Ancient History" 
                      value={formData.otherInterests}
                      onChange={(e) => setFormData({...formData, otherInterests: e.target.value})}
                    />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <Label htmlFor="preferences">Work Preferences & Salary Expectations</Label>
                  <Textarea 
                    id="preferences" 
                    placeholder="Describe your ideal work environment, preferred work-life balance, and salary range (e.g., $80k-$120k, fully remote preferred)." 
                    className="min-h-[150px]"
                    value={formData.preferences}
                    onChange={(e) => setFormData({...formData, preferences: e.target.value})}
                  />
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-6">
              <Button 
                variant="outline" 
                onClick={handleBack} 
                disabled={step === 1}
              >
                Back
              </Button>
              <Button 
                onClick={handleNext} 
                className="bg-primary hover:bg-primary/90 min-w-[120px]"
                disabled={step === 1 && !formData.education}
              >
                {step === STEPS ? "Finish Analysis" : "Next Step"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  )
}
