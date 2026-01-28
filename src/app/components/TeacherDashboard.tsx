import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import {
  BookOpen,
  Calendar,
  FileText,
  LogOut,
  Upload,
  Users,
  ClipboardList,
  BookMarked,
  BarChart3,
  MessageSquare,
  CheckSquare,
  Download,
  QrCode,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  Mail,
  Send,
  Paperclip,
} from "lucide-react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Progress } from "./ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";
import { Checkbox } from "./ui/checkbox";

interface TeacherDashboardProps {
  user: { name: string; id: string };
  onLogout: () => void;
}

export default function TeacherDashboard({ user, onLogout }: TeacherDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const courses = [
    { id: 1, name: "Développement web", class: "Master 1", students: 45 },
    { id: 2, name: "Systèmes distribués", class: "Master 1", students: 52 },
    { id: 3, name: "Cloud computing et virtualisation", class: "Master 1", students: 48 },
  ];

  const schedule = [
    { day: "Lundi", time: "10:15 - 12:15", course: "Développement web", room: "Lab B203" },
    { day: "Mardi", time: "09:00 - 11:00", course: "Systèmes distribués", room: "Salle A101" },
    { day: "Jeudi", time: "10:00 - 12:00", course: "Cloud computing et virtualisation", room: "Lab B204" },
    { day: "Vendredi", time: "08:00 - 10:00", course: "Développement web", room: "Lab B203" },
  ];

  const students = [
    { id: "STU001", name: "Marie Dupont", class: "Master 1", grade: "", attendance: "95%", average: 15.5, present: true },
    { id: "STU002", name: "Pierre Martin", class: "Master 1", grade: "", attendance: "88%", average: 12.3, present: true },
    { id: "STU003", name: "Sophie Bernard", class: "Master 1", grade: "", attendance: "92%", average: 16.8, present: false },
    { id: "STU004", name: "Lucas Petit", class: "Master 1", grade: "", attendance: "78%", average: 9.5, present: true },
    { id: "STU005", name: "Emma Dubois", class: "Master 1", grade: "", attendance: "100%", average: 17.2, present: true },
  ];

  const courseMaterials = [
    { title: "Introduction à React", type: "PDF", date: "3 janvier 2026", downloads: 42 },
    { title: "TP Systèmes distribués", type: "ZIP", date: "28 décembre 2025", downloads: 38 },
    { title: "Cours Cloud & Virtualisation", type: "PDF", date: "20 décembre 2025", downloads: 51 },
  ];

  // Analytics data
  const performanceData = [
    { semaine: "S1", moyenne: 12.5 },
    { semaine: "S2", moyenne: 13.2 },
    { semaine: "S3", moyenne: 14.1 },
    { semaine: "S4", moyenne: 13.8 },
    { semaine: "S5", moyenne: 14.5 },
    { semaine: "S6", moyenne: 15.2 },
  ];

  const gradeDistribution = [
    { range: "0-5", count: 2 },
    { range: "5-10", count: 5 },
    { range: "10-12", count: 12 },
    { range: "12-14", count: 15 },
    { range: "14-16", count: 8 },
    { range: "16-20", count: 3 },
  ];

  // Homework/assignments
  const assignments = [
    { id: 1, title: "TP React - Composants avancés", course: "Développement web", dueDate: "15 jan 2026", submitted: 32, total: 45, status: "En cours" },
    { id: 2, title: "Projet Microservices", course: "Systèmes distribués", dueDate: "20 jan 2026", submitted: 45, total: 52, status: "En cours" },
    { id: 3, title: "Exercices Docker", course: "Cloud computing", dueDate: "10 jan 2026", submitted: 48, total: 48, status: "Terminé" },
  ];

  // Messages
  const messages = [
    { id: 1, from: "Marie Dupont", subject: "Question sur le TP React", date: "Aujourd'hui 14:30", unread: true },
    { id: 2, from: "Pierre Martin", subject: "Demande de report", date: "Aujourd'hui 10:15", unread: true },
    { id: 3, from: "Sophie Bernard", subject: "Ressources complémentaires", date: "Hier 16:45", unread: false },
  ];

  const studentsAtRisk = students.filter(s => s.average < 10 || parseFloat(s.attendance) < 80);
  const todoCount = assignments.filter(a => a.status === "En cours").length + messages.filter(m => m.unread).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <BookOpen className="size-8 text-green-600" />
              </div>
              <div>
                <h1 className="text-xl">Portail Enseignant</h1>
                <p className="text-sm text-muted-foreground">{user.name} • {user.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {todoCount > 0 && (
                <Badge variant="destructive" className="px-3 py-1">
                  {todoCount} tâches
                </Badge>
              )}
              <Button variant="outline" onClick={onLogout}>
                <LogOut className="size-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <ScrollArea className="w-full">
            <TabsList className="inline-flex w-auto mb-8">
              <TabsTrigger value="overview">
                <BookMarked className="size-4 mr-2" />
                Aperçu
              </TabsTrigger>
              <TabsTrigger value="analytics">
                <BarChart3 className="size-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="assignments">
                <CheckSquare className="size-4 mr-2" />
                Devoirs
              </TabsTrigger>
              <TabsTrigger value="attendance">
                <ClipboardList className="size-4 mr-2" />
                Émargement
              </TabsTrigger>
              <TabsTrigger value="messages">
                <MessageSquare className="size-4 mr-2" />
                Messages
              </TabsTrigger>
              <TabsTrigger value="courses">
                <Upload className="size-4 mr-2" />
                Cours
              </TabsTrigger>
              <TabsTrigger value="schedule">
                <Calendar className="size-4 mr-2" />
                Planning
              </TabsTrigger>
              <TabsTrigger value="grades">
                <FileText className="size-4 mr-2" />
                Notes
              </TabsTrigger>
              <TabsTrigger value="journal">
                <BookOpen className="size-4 mr-2" />
                Cahier
              </TabsTrigger>
            </TabsList>
          </ScrollArea>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Mes Cours</CardTitle>
                  <BookOpen className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{courses.length}</div>
                  <p className="text-sm text-muted-foreground">Cours actifs</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Étudiants</CardTitle>
                  <Users className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{courses.reduce((sum, c) => sum + c.students, 0)}</div>
                  <p className="text-sm text-muted-foreground">Total</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Devoirs en attente</CardTitle>
                  <Clock className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{assignments.filter(a => a.status === "En cours").length}</div>
                  <p className="text-sm text-muted-foreground">À corriger</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Étudiants à risque</CardTitle>
                  <AlertCircle className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl text-red-600">{studentsAtRisk.length}</div>
                  <p className="text-sm text-muted-foreground">Nécessitent attention</p>
                </CardContent>
              </Card>
            </div>

            {/* To-do list */}
            <Card>
              <CardHeader>
                <CardTitle>À faire aujourd'hui</CardTitle>
                <CardDescription>Vos tâches prioritaires</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {assignments.filter(a => a.status === "En cours").map((assignment) => (
                    <div key={assignment.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Checkbox />
                        <div>
                          <p>{assignment.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {assignment.submitted}/{assignment.total} rendus • Échéance: {assignment.dueDate}
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Voir</Button>
                    </div>
                  ))}
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Checkbox />
                      <div>
                        <p>Saisir les notes - Examen Systèmes distribués</p>
                        <p className="text-sm text-muted-foreground">52 étudiants • Date limite: 12 jan 2026</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Saisir</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Students at risk */}
              {studentsAtRisk.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="size-5 text-red-600" />
                      Étudiants nécessitant un suivi
                    </CardTitle>
                    <CardDescription>Moyenne &lt; 10 ou assiduité &lt; 80%</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {studentsAtRisk.map((student) => (
                        <div key={student.id} className="p-3 border border-red-200 rounded-lg bg-red-50/50">
                          <div className="flex items-center justify-between">
                            <div>
                              <p>{student.name}</p>
                              <div className="flex gap-3 text-sm text-muted-foreground mt-1">
                                <span>Moyenne: {student.average}/20</span>
                                <span>Présence: {student.attendance}</span>
                              </div>
                            </div>
                            <Button variant="outline" size="sm">
                              <Mail className="size-4 mr-2" />
                              Contacter
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Recent messages */}
              <Card>
                <CardHeader>
                  <CardTitle>Messages récents</CardTitle>
                  <CardDescription>{messages.filter(m => m.unread).length} non lus</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {messages.map((message) => (
                      <div key={message.id} className={`p-3 border rounded-lg ${message.unread ? 'bg-blue-50/50 border-blue-200' : ''}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p>{message.from}</p>
                              {message.unread && <Badge variant="default" className="text-xs">Nouveau</Badge>}
                            </div>
                            <p className="text-sm mt-1">{message.subject}</p>
                            <p className="text-xs text-muted-foreground mt-1">{message.date}</p>
                          </div>
                          <Button variant="ghost" size="sm">
                            <MessageSquare className="size-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Évolution de la moyenne de classe</CardTitle>
                  <CardDescription>Développement web - Master 1</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="semaine" />
                      <YAxis domain={[0, 20]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="moyenne" stroke="#10b981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Distribution des notes</CardTitle>
                  <CardDescription>Dernier examen - Développement web</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={gradeDistribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Taux de réussite</CardTitle>
                  <TrendingUp className="size-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">87.5%</div>
                  <Progress value={87.5} className="mt-2" />
                  <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                    <TrendingUp className="size-3" />
                    +5% vs semestre dernier
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Moyenne générale</CardTitle>
                  <BarChart3 className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">14.2/20</div>
                  <Progress value={71} className="mt-2" />
                  <p className="text-xs text-muted-foreground mt-2">Toutes classes confondues</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Taux de présence</CardTitle>
                  <CheckCircle className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">89%</div>
                  <Progress value={89} className="mt-2" />
                  <p className="text-xs text-muted-foreground mt-2">Moyenne du semestre</p>
                </CardContent>
              </Card>
            </div>

            {/* Comparison by course */}
            <Card>
              <CardHeader>
                <CardTitle>Comparaison par cours</CardTitle>
                <CardDescription>Performance et engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Cours</TableHead>
                      <TableHead>Étudiants</TableHead>
                      <TableHead>Moyenne</TableHead>
                      <TableHead>Taux réussite</TableHead>
                      <TableHead>Présence</TableHead>
                      <TableHead>Tendance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Développement web</TableCell>
                      <TableCell>45</TableCell>
                      <TableCell>14.5/20</TableCell>
                      <TableCell>
                        <Badge variant="default">91%</Badge>
                      </TableCell>
                      <TableCell>92%</TableCell>
                      <TableCell>
                        <TrendingUp className="size-4 text-green-600" />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Systèmes distribués</TableCell>
                      <TableCell>52</TableCell>
                      <TableCell>13.2/20</TableCell>
                      <TableCell>
                        <Badge variant="secondary">85%</Badge>
                      </TableCell>
                      <TableCell>88%</TableCell>
                      <TableCell>
                        <TrendingUp className="size-4 text-green-600" />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Cloud computing</TableCell>
                      <TableCell>48</TableCell>
                      <TableCell>12.8/20</TableCell>
                      <TableCell>
                        <Badge variant="secondary">83%</Badge>
                      </TableCell>
                      <TableCell>86%</TableCell>
                      <TableCell>
                        <TrendingDown className="size-4 text-orange-600" />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Assignments Tab */}
          <TabsContent value="assignments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Créer un nouveau devoir</CardTitle>
                <CardDescription>Assignez un travail à vos étudiants</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Cours</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez" />
                        </SelectTrigger>
                        <SelectContent>
                          {courses.map((course) => (
                            <SelectItem key={course.id} value={course.id.toString()}>
                              {course.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Type de devoir" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tp">TP</SelectItem>
                          <SelectItem value="td">TD</SelectItem>
                          <SelectItem value="projet">Projet</SelectItem>
                          <SelectItem value="exercice">Exercice</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Titre du devoir</Label>
                    <Input placeholder="Ex: TP3 - Composants React" />
                  </div>
                  <div className="space-y-2">
                    <Label>Consignes</Label>
                    <Textarea placeholder="Décrivez le travail à réaliser..." className="min-h-[100px]" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Date limite</Label>
                      <Input type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label>Points</Label>
                      <Input type="number" placeholder="20" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Fichiers joints (optionnel)</Label>
                    <Input type="file" />
                  </div>
                  <Button className="w-full">
                    <CheckSquare className="size-4 mr-2" />
                    Publier le devoir
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Devoirs actifs</CardTitle>
                <CardDescription>Suivez les rendus et corrigez les travaux</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assignments.map((assignment) => (
                    <div key={assignment.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4>{assignment.title}</h4>
                            <Badge variant={assignment.status === "Terminé" ? "default" : "secondary"}>
                              {assignment.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{assignment.course}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">Échéance: {assignment.dueDate}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Rendus: {assignment.submitted}/{assignment.total}</span>
                          <span>{Math.round((assignment.submitted / assignment.total) * 100)}%</span>
                        </div>
                        <Progress value={(assignment.submitted / assignment.total) * 100} />
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm" className="flex-1">
                          <FileText className="size-4 mr-2" />
                          Voir les rendus ({assignment.submitted})
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Download className="size-4 mr-2" />
                          Télécharger tout
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Attendance/Émargement Tab */}
          <TabsContent value="attendance" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Émargement numérique</CardTitle>
                  <CardDescription>Cochez les présents pour le cours d'aujourd'hui</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Cours</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez" />
                          </SelectTrigger>
                          <SelectContent>
                            {courses.map((course) => (
                              <SelectItem key={course.id} value={course.id.toString()}>
                                {course.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Date</Label>
                        <Input type="date" defaultValue="2026-01-07" />
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      {students.map((student) => (
                        <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Checkbox defaultChecked={student.present} />
                            <div>
                              <p>{student.name}</p>
                              <p className="text-sm text-muted-foreground">{student.id}</p>
                            </div>
                          </div>
                          <Badge variant={student.present ? "default" : "destructive"}>
                            {student.present ? "Présent" : "Absent"}
                          </Badge>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full">
                      <CheckCircle className="size-4 mr-2" />
                      Valider l'émargement
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>QR Code pour émargement</CardTitle>
                  <CardDescription>Les étudiants scannent pour confirmer leur présence</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-white p-8 rounded-lg border-2 border-dashed flex flex-col items-center justify-center">
                      <div className="bg-green-100 p-6 rounded-lg">
                        <QrCode className="size-32 text-green-600" />
                      </div>
                      <p className="text-sm text-muted-foreground mt-4 text-center">
                        Cours: Développement web<br/>
                        7 janvier 2026 - 10:15
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline">
                        <QrCode className="size-4 mr-2" />
                        Générer QR
                      </Button>
                      <Button variant="outline">
                        <Download className="size-4 mr-2" />
                        Télécharger
                      </Button>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-sm">
                        <strong>Scannés:</strong> 42/45 étudiants (93%)
                      </p>
                      <Progress value={93} className="mt-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Attendance history */}
            <Card>
              <CardHeader>
                <CardTitle>Historique des absences</CardTitle>
                <CardDescription>Suivi détaillé par étudiant</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Étudiant</TableHead>
                      <TableHead>Total absences</TableHead>
                      <TableHead>Justifiées</TableHead>
                      <TableHead>Non justifiées</TableHead>
                      <TableHead>Taux présence</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => {
                      const attendance = parseFloat(student.attendance);
                      const totalAbsences = Math.round((100 - attendance) / 100 * 20);
                      const justified = Math.floor(totalAbsences * 0.6);
                      const notJustified = totalAbsences - justified;
                      
                      return (
                        <TableRow key={student.id}>
                          <TableCell>{student.name}</TableCell>
                          <TableCell>{totalAbsences}h</TableCell>
                          <TableCell>{justified}h</TableCell>
                          <TableCell>
                            <Badge variant={notJustified > 3 ? "destructive" : "secondary"}>
                              {notJustified}h
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {student.attendance}
                              <Progress value={attendance} className="w-20" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">Détails</Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="md:col-span-1">
                <CardHeader>
                  <CardTitle>Boîte de réception</CardTitle>
                  <CardDescription>{messages.filter(m => m.unread).length} non lus</CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[500px]">
                    <div className="space-y-2">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`p-3 border rounded-lg cursor-pointer hover:bg-accent transition-colors ${
                            message.unread ? 'bg-blue-50 border-blue-200' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between mb-1">
                            <p className="font-medium text-sm">{message.from}</p>
                            {message.unread && <div className="size-2 bg-blue-600 rounded-full mt-1" />}
                          </div>
                          <p className="text-sm line-clamp-1">{message.subject}</p>
                          <p className="text-xs text-muted-foreground mt-1">{message.date}</p>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Nouveau message</CardTitle>
                  <CardDescription>Envoyer un message aux étudiants</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="space-y-2">
                      <Label>Destinataires</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all-dev">Tous - Développement web</SelectItem>
                          <SelectItem value="all-sys">Tous - Systèmes distribués</SelectItem>
                          <SelectItem value="all-cloud">Tous - Cloud computing</SelectItem>
                          <SelectItem value="individual">Étudiant individuel</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Objet</Label>
                      <Input placeholder="Ex: Rappel - TP à rendre" />
                    </div>
                    <div className="space-y-2">
                      <Label>Message</Label>
                      <Textarea 
                        placeholder="Écrivez votre message..." 
                        className="min-h-[200px]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Pièces jointes (optionnel)</Label>
                      <Input type="file" />
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1">
                        <Send className="size-4 mr-2" />
                        Envoyer
                      </Button>
                      <Button variant="outline">
                        <Paperclip className="size-4 mr-2" />
                        Brouillon
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Quick actions */}
            <Card>
              <CardHeader>
                <CardTitle>Modèles de messages</CardTitle>
                <CardDescription>Utilisez des modèles pré-remplis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  <Button variant="outline" className="justify-start">
                    <Mail className="size-4 mr-2" />
                    Rappel de deadline
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <Mail className="size-4 mr-2" />
                    Absence injustifiée
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <Mail className="size-4 mr-2" />
                    Félicitations
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Déposer un nouveau document</CardTitle>
                  <CardDescription>Partagez vos supports de cours avec les étudiants</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="space-y-2">
                      <Label>Cours</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un cours" />
                        </SelectTrigger>
                        <SelectContent>
                          {courses.map((course) => (
                            <SelectItem key={course.id} value={course.id.toString()}>
                              {course.name} - {course.class}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Titre du document</Label>
                      <Input placeholder="Ex: Cours chapitre 3" />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea placeholder="Description du contenu..." />
                    </div>
                    <div className="space-y-2">
                      <Label>Fichier</Label>
                      <Input type="file" />
                    </div>
                    <Button className="w-full">
                      <Upload className="size-4 mr-2" />
                      Publier le document
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Documents publiés</CardTitle>
                  <CardDescription>Vos supports de cours récents</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {courseMaterials.map((material, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <FileText className="size-5 text-green-600" />
                          <div>
                            <p>{material.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {material.type} • Publié le {material.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-sm text-muted-foreground">
                            {material.downloads} téléchargements
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">Modifier</Button>
                            <Button variant="outline" size="sm">
                              <Download className="size-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <CardTitle>Mon Planning</CardTitle>
                <CardDescription>Emploi du temps de la semaine</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {schedule.map((item, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <Calendar className="size-6 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4>{item.course}</h4>
                            <Badge>{item.day}</Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                            <div>⏰ {item.time}</div>
                            <div>📍 {item.room}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Grades Tab */}
          <TabsContent value="grades">
            <Card>
              <CardHeader>
                <CardTitle>Saisie des notes</CardTitle>
                <CardDescription>Évaluez vos étudiants</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Cours</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un cours" />
                        </SelectTrigger>
                        <SelectContent>
                          {courses.map((course) => (
                            <SelectItem key={course.id} value={course.id.toString()}>
                              {course.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Type d'évaluation</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="exam">Examen</SelectItem>
                          <SelectItem value="td">TD</SelectItem>
                          <SelectItem value="tp">TP</SelectItem>
                          <SelectItem value="projet">Projet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Nom</TableHead>
                      <TableHead>Classe</TableHead>
                      <TableHead>Note /20</TableHead>
                      <TableHead>Assiduité</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell>{student.id}</TableCell>
                        <TableCell>{student.name}</TableCell>
                        <TableCell>{student.class}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            placeholder="Note"
                            className="w-20"
                            min="0"
                            max="20"
                            step="0.5"
                          />
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{student.attendance}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <div className="flex gap-3 mt-4">
                  <Button className="flex-1">Enregistrer les notes</Button>
                  <Button variant="outline">
                    <Download className="size-4 mr-2" />
                    Exporter Excel
                  </Button>
                  <Button variant="outline">
                    <FileText className="size-4 mr-2" />
                    Générer PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Journal Tab */}
          <TabsContent value="journal">
            <Card>
              <CardHeader>
                <CardTitle>Cahier des textes</CardTitle>
                <CardDescription>Enregistrez le contenu des séances</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Cours</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un cours" />
                        </SelectTrigger>
                        <SelectContent>
                          {courses.map((course) => (
                            <SelectItem key={course.id} value={course.id.toString()}>
                              {course.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Input type="date" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Titre de la séance</Label>
                    <Input placeholder="Ex: Introduction aux hooks React" />
                  </div>
                  <div className="space-y-2">
                    <Label>Contenu de la séance</Label>
                    <Textarea
                      placeholder="Décrivez le contenu abordé lors de cette séance..."
                      className="min-h-[120px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Travail à faire</Label>
                    <Textarea
                      placeholder="Instructions pour les étudiants..."
                      className="min-h-[80px]"
                    />
                  </div>
                  <Button className="w-full">
                    <ClipboardList className="size-4 mr-2" />
                    Enregistrer la séance
                  </Button>
                </form>

                <Separator className="my-6" />

                <div>
                  <h4 className="mb-4">Séances récentes</h4>
                  <div className="space-y-3">
                    {[
                      {
                        course: "Développement web",
                        date: "5 janvier 2026",
                        title: "Hooks React avancés",
                      },
                      {
                        course: "Systèmes distribués",
                        date: "4 janvier 2026",
                        title: "Architecture microservices",
                      },
                    ].map((session, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4>{session.title}</h4>
                          <Badge variant="outline">{session.date}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{session.course}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
