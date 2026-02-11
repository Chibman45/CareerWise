
"use client"

import { NavBar } from "@/components/nav-bar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Users, 
  Briefcase, 
  Search, 
  Plus, 
  Settings2, 
  TrendingUp,
  BarChart4,
  Download
} from "lucide-react"

export default function AdminDashboard() {
  const users = [
    { name: "John Doe", email: "john@example.com", assessmentStatus: "Completed", score: 82, lastActive: "2 hours ago" },
    { name: "Sarah Smith", email: "sarah@example.com", assessmentStatus: "In Progress", score: 0, lastActive: "1 day ago" },
    { name: "Michael Ross", email: "mross@legal.com", assessmentStatus: "Completed", score: 94, lastActive: "3 days ago" },
    { name: "Emma Wilson", email: "emma@tech.io", assessmentStatus: "Completed", score: 71, lastActive: "5 days ago" },
  ]

  const careerStats = [
    { name: "Software Engineer", views: 1250, roadmapCompletions: 340, demand: "Rising" },
    { name: "UX Designer", views: 980, roadmapCompletions: 120, demand: "Stable" },
    { name: "Product Manager", views: 850, roadmapCompletions: 85, demand: "Rising" },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      <main className="flex-1 container mx-auto px-4 py-8 space-y-8">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
            <h1 className="text-3xl font-headline font-bold text-primary">Admin Control Center</h1>
            <p className="text-muted-foreground">Monitor platform usage and manage career data.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" /> Export Data
            </Button>
            <Button size="sm" className="bg-primary gap-2">
              <Plus className="h-4 w-4" /> New Career Entry
            </Button>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12,482</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Assessments Done</CardTitle>
              <BarChart4 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8,230</div>
              <p className="text-xs text-muted-foreground">66% completion rate</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Roadmaps</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3,541</div>
              <p className="text-xs text-muted-foreground">Top: Software Eng</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Avg Readiness</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">68.2%</div>
              <p className="text-xs text-muted-foreground">+2.4% avg improvement</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="users" className="space-y-6">
          <div className="flex justify-between items-center bg-muted/30 p-1 rounded-lg">
            <TabsList>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="careers">Career Database</TabsTrigger>
              <TabsTrigger value="settings">Global Settings</TabsTrigger>
            </TabsList>
            <div className="relative w-64 mr-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search..." className="pl-8 h-9" />
            </div>
          </div>

          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Assessment</TableHead>
                      <TableHead>Readiness Score</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.email}>
                        <TableCell>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-xs text-muted-foreground">{user.email}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.assessmentStatus === 'Completed' ? 'default' : 'secondary'}>
                            {user.assessmentStatus}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-bold">{user.score}%</span>
                            <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-primary" style={{ width: `${user.score}%` }} />
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">{user.lastActive}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">View Profile</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="careers" className="space-y-4">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Career Role</TableHead>
                      <TableHead>Total Views</TableHead>
                      <TableHead>Completions</TableHead>
                      <TableHead>Market Demand</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {careerStats.map((career) => (
                      <TableRow key={career.name}>
                        <TableCell className="font-medium">{career.name}</TableCell>
                        <TableCell>{career.views}</TableCell>
                        <TableCell>{career.roadmapCompletions}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={career.demand === 'Rising' ? 'border-green-500 text-green-500' : ''}>
                            {career.demand}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" className="gap-2">
                            <Settings2 className="h-4 w-4" /> Edit Roadmap
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>System Configuration</CardTitle>
                <CardDescription>Adjust platform-wide scoring weights and AI parameters.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">Administration settings and configuration controls would appear here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
