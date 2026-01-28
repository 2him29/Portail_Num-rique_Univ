import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import {
  GraduationCap,
  Calendar,
  FileText,
  Bell,
  LogOut,
  BookOpen,
  Clock,
  Download,
  Send,
  BarChart3,
  MessageSquare,
  CheckSquare,
  TrendingUp,
  TrendingDown,
  Trophy,
  Target,
  AlertCircle,
  Upload,
  Mail,
  QrCode,
} from "lucide-react";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from "recharts";
import { Input } from "./ui/input";

interface StudentDashboardProps {
  user: { name: string; id: string };
  onLogout: () => void;
}

export default function StudentDashboard({ user, onLogout }: StudentDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const grades = [
    { subject: "Systèmes distribués", grade: 15.5, coefficient: 4, status: "Validé", teacher: "Prof. Dubois" },
    { subject: "Développement web", grade: 17, coefficient: 4, status: "Validé", teacher: "Prof. Martin" },
    { subject: "Cyber Sécurité", grade: 14, coefficient: 3, status: "Validé", teacher: "Prof. Bernard" },
    { subject: "Compilation", grade: 16, coefficient: 3, status: "Validé", teacher: "Prof. Rousseau" },
    { subject: "Gestion de projet", grade: 13.5, coefficient: 1, status: "En cours", teacher: "Prof. Lefebvre" },
    { subject: "Cloud computing et virtualisation", grade: 15, coefficient: 1, status: "Validé", teacher: "Prof. Laurent" },
    { subject: "Anglais", grade: 14.5, coefficient: 1, status: "Validé", teacher: "Prof. Smith" },
  ];

  const schedule = [
    { day: "Lundi", time: "08:00 - 10:00", subject: "Systèmes distribués", room: "Salle A101", teacher: "Prof. Dubois" },
    { day: "Lundi", time: "10:15 - 12:15", subject: "Développement web", room: "Lab B203", teacher: "Prof. Martin" },
    { day: "Mardi", time: "09:00 - 11:00", subject: "Cyber Sécurité", room: "Lab B201", teacher: "Prof. Bernard" },
    { day: "Mardi", time: "14:00 - 16:00", subject: "Compilation", room: "Salle C305", teacher: "Prof. Rousseau" },
    { day: "Mercredi", time: "08:00 - 10:00", subject: "Gestion de projet", room: "Salle A202", teacher: "Prof. Lefebvre" },
    { day: "Jeudi", time: "10:00 - 12:00", subject: "Cloud computing et virtualisation", room: "Lab B204", teacher: "Prof. Laurent" },
    { day: "Vendredi", time: "09:00 - 10:00", subject: "Anglais", room: "Salle C102", teacher: "Prof. Smith" },
  ];

  const news = [
    {
      title: "Inscription aux examens du semestre",
      date: "5 janvier 2026",
      content: "Les inscriptions aux examens sont ouvertes jusqu'au 20 janvier.",
      priority: "high",
    },
    {
      title: "Nouvelle bibliothèque numérique",
      date: "3 janvier 2026",
      content: "Accédez à plus de 10 000 ouvrages en ligne.",
      priority: "medium",
    },
    {
      title: "Conférence sur l'IA",
      date: "28 décembre 2025",
      content: "Conférence exceptionnelle le 15 janvier sur l'intelligence artificielle.",
      priority: "low",
    },
  ];

  // New data for enhanced features
  const assignments = [
    { id: 1, title: "TP React - Composants avancés", course: "Développement web", dueDate: "15 jan 2026", status: "À faire", points: 20 },
    { id: 2, title: "Projet Microservices", course: "Systèmes distribués", dueDate: "20 jan 2026", status: "En cours", points: 40 },
    { id: 3, title: "Exercices Docker", course: "Cloud computing", dueDate: "10 jan 2026", status: "Rendu", points: 15, grade: 14.5 },
    { id: 4, title: "Analyse de sécurité", course: "Cyber Sécurité", dueDate: "12 jan 2026", status: "À faire", points: 25 },
  ];

  const messages = [
    { id: 1, from: "Prof. Martin", subject: "Rappel - TP à rendre", date: "Aujourd'hui 14:30", unread: true, course: "Développement web" },
    { id: 2, from: "Administration", subject: "Inscription aux examens", date: "Aujourd'hui 10:15", unread: true, course: null },
    { id: 3, from: "Prof. Dubois", subject: "Supports de cours disponibles", date: "Hier 16:45", unread: false, course: "Systèmes distribués" },
  ];

  const progressData = [
    { semaine: "S1", moyenne: 13.5 },
    { semaine: "S2", moyenne: 14.2 },
    { semaine: "S3", moyenne: 14.8 },
    { semaine: "S4", moyenne: 15.1 },
    { semaine: "S5", moyenne: 15.4 },
    { semaine: "S6", moyenne: 15.6 },
  ];

  const radarData = [
    { subject: "Sys. dist.", note: 15.5, moyenne: 13 },
    { subject: "Dev web", note: 17, moyenne: 14 },
    { subject: "Cyber Séc.", note: 14, moyenne: 12.5 },
    { subject: "Compilation", note: 16, moyenne: 13.5 },
    { subject: "G. projet", note: 13.5, moyenne: 14 },
    { subject: "Cloud", note: 15, moyenne: 13 },
    { subject: "Anglais", note: 14.5, moyenne: 15 },
  ];

  const courseMaterials = [
    { id: 1, title: "Introduction à React", course: "Développement web", type: "PDF", date: "3 janvier 2026", size: "2.5 MB" },
    { id: 2, title: "TP Systèmes distribués", course: "Systèmes distribués", type: "ZIP", date: "28 décembre 2025", size: "5.1 MB" },
    { id: 3, title: "Cours Cyber Sécurité - Chapitre 3", course: "Cyber Sécurité", type: "PDF", date: "20 décembre 2025", size: "3.8 MB" },
    { id: 4, title: "Exercices Compilation", course: "Compilation", type: "PDF", date: "15 décembre 2025", size: "1.2 MB" },
  ];

  const averageGrade = grades.reduce((acc, g) => acc + g.grade * g.coefficient, 0) / 
                       grades.reduce((acc, g) => acc + g.coefficient, 0);

  const pendingAssignments = assignments.filter(a => a.status !== "Rendu").length;
  const unreadMessages = messages.filter(m => m.unread).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <GraduationCap className="size-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl">Portail Étudiant</h1>
                <p className="text-sm text-muted-foreground">{user.name} • {user.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {(pendingAssignments > 0 || unreadMessages > 0) && (
                <div className="flex gap-2">
                  {pendingAssignments > 0 && (
                    <Badge variant="destructive">{pendingAssignments} devoirs</Badge>
                  )}
                  {unreadMessages > 0 && (
                    <Badge variant="default">{unreadMessages} messages</Badge>
                  )}
                </div>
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
                <BarChart3 className="size-4 mr-2" />
                Aperçu
              </TabsTrigger>
              <TabsTrigger value="assignments">
                <CheckSquare className="size-4 mr-2" />
                Devoirs
              </TabsTrigger>
              <TabsTrigger value="grades">
                <FileText className="size-4 mr-2" />
                Notes
              </TabsTrigger>
              <TabsTrigger value="schedule">
                <Calendar className="size-4 mr-2" />
                Emploi du temps
              </TabsTrigger>
              <TabsTrigger value="materials">
                <BookOpen className="size-4 mr-2" />
                Supports
              </TabsTrigger>
              <TabsTrigger value="messages">
                <MessageSquare className="size-4 mr-2" />
                Messages
              </TabsTrigger>
              <TabsTrigger value="documents">
                <Download className="size-4 mr-2" />
                Documents
              </TabsTrigger>
              <TabsTrigger value="requests">
                <Send className="size-4 mr-2" />
                Demandes
              </TabsTrigger>
            </TabsList>
          </ScrollArea>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Moyenne générale</CardTitle>
                  <Trophy className="size-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{averageGrade.toFixed(2)}/20</div>
                  <Progress value={averageGrade * 5} className="mt-2" />
                  <p className="text-xs text-green-600 mt-2 flex items-center gap-1 text-[12px]">
                    <TrendingUp className="size-3" />
                    +0.8 ce mois
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Devoirs en attente</CardTitle>
                  <Clock className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{pendingAssignments}</div>
                  <p className="text-sm text-muted-foreground">À rendre</p>
                  {pendingAssignments > 0 && (
                    <Badge variant="destructive" className="mt-2">Urgent</Badge>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Messages</CardTitle>
                  <MessageSquare className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{unreadMessages}</div>
                  <p className="text-sm text-muted-foreground">Non lus</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Prochain cours</CardTitle>
                  <Clock className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-lg">Systèmes distribués</div>
                  <p className="text-sm text-muted-foreground">Lundi 08:00</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions rapides</CardTitle>
                <CardDescription>Accès direct aux fonctionnalités principales</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-3">
                  <Button variant="outline" className="justify-start" onClick={() => setActiveTab("assignments")}>
                    <CheckSquare className="size-4 mr-2" />
                    Mes devoirs
                  </Button>
                  <Button variant="outline" className="justify-start" onClick={() => setActiveTab("grades")}>
                    <BarChart3 className="size-4 mr-2" />
                    Consulter notes
                  </Button>
                  <Button variant="outline" className="justify-start" onClick={() => setActiveTab("schedule")}>
                    <Calendar className="size-4 mr-2" />
                    Emploi du temps
                  </Button>
                  <Button variant="outline" className="justify-start" onClick={() => setActiveTab("documents")}>
                    <Download className="size-4 mr-2" />
                    Télécharger docs
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Progress chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Évolution de ma moyenne</CardTitle>
                  <CardDescription>Progression sur le semestre</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={progressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="semaine" />
                      <YAxis domain={[0, 20]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="moyenne" stroke="#3b82f6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Radar chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance par matière</CardTitle>
                  <CardDescription>Vous vs Moyenne de classe</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <RadarChart data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis domain={[0, 20]} />
                      <Radar name="Vous" dataKey="note" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                      <Radar name="Moyenne" dataKey="moyenne" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                      <Legend />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Announcements */}
            <Card>
              <CardHeader>
                <CardTitle>Actualités et Annonces</CardTitle>
                <CardDescription>Restez informé des dernières nouvelles</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-4">
                    {news.map((item, index) => (
                      <div key={index}>
                        <div className="flex items-start gap-4">
                          <Bell className={`size-5 mt-1 ${
                            item.priority === "high" ? "text-red-500" :
                            item.priority === "medium" ? "text-orange-500" :
                            "text-blue-500"
                          }`} />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4>{item.title}</h4>
                              {item.priority === "high" && (
                                <Badge variant="destructive">Urgent</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{item.date}</p>
                            <p className="text-sm mt-2">{item.content}</p>
                          </div>
                        </div>
                        {index < news.length - 1 && <Separator className="mt-4" />}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Assignments Tab */}
          <TabsContent value="assignments" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">À faire</CardTitle>
                  <AlertCircle className="size-4 text-orange-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{assignments.filter(a => a.status === "À faire").length}</div>
                  <p className="text-sm text-muted-foreground">Devoirs à commencer</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">En cours</CardTitle>
                  <Clock className="size-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{assignments.filter(a => a.status === "En cours").length}</div>
                  <p className="text-sm text-muted-foreground">En progression</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Rendus</CardTitle>
                  <CheckSquare className="size-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{assignments.filter(a => a.status === "Rendu").length}</div>
                  <p className="text-sm text-muted-foreground">Complétés</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Mes devoirs</CardTitle>
                <CardDescription>Travaux à rendre et projets en cours</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assignments.map((assignment) => (
                    <div key={assignment.id} className={`p-4 border rounded-lg ${
                      assignment.status === "À faire" ? "border-orange-200 bg-orange-50/50" :
                      assignment.status === "En cours" ? "border-blue-200 bg-blue-50/50" :
                      "border-green-200 bg-green-50/50"
                    }`}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4>{assignment.title}</h4>
                            <Badge variant={
                              assignment.status === "À faire" ? "destructive" :
                              assignment.status === "En cours" ? "default" :
                              "secondary"
                            }>
                              {assignment.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{assignment.course}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">Échéance: {assignment.dueDate}</p>
                          <p className="text-sm text-muted-foreground">{assignment.points} points</p>
                        </div>
                      </div>

                      {assignment.status === "Rendu" && assignment.grade && (
                        <div className="p-3 bg-white rounded border mb-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Note obtenue:</span>
                            <span className="text-lg font-medium">{assignment.grade}/{assignment.points}</span>
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2">
                        {assignment.status !== "Rendu" ? (
                          <>
                            <Button variant="outline" size="sm" className="flex-1">
                              <FileText className="size-4 mr-2" />
                              Voir consignes
                            </Button>
                            <Button size="sm" className="flex-1">
                              <Upload className="size-4 mr-2" />
                              Rendre le devoir
                            </Button>
                          </>
                        ) : (
                          <Button variant="outline" size="sm" className="w-full">
                            <Download className="size-4 mr-2" />
                            Télécharger ma copie
                          </Button>
                        )}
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
                <CardTitle>Mes Notes</CardTitle>
                <CardDescription>Consultez vos résultats académiques</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Moyenne Générale</p>
                      <p className="text-3xl">{averageGrade.toFixed(2)}/20</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="default">Rang: 5/45</Badge>
                        <Badge variant="secondary">Validé</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <Progress value={averageGrade * 5} className="w-32 mb-2" />
                      <Button variant="outline" size="sm">
                        <Download className="size-4 mr-2" />
                        Télécharger relevé
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {grades.map((grade, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4>{grade.subject}</h4>
                            <Badge variant={grade.status === "Validé" ? "default" : "secondary"}>
                              {grade.status}
                            </Badge>
                          </div>
                          <div className="flex gap-3 text-sm text-muted-foreground">
                            <span>Coefficient: {grade.coefficient}</span>
                            <span>•</span>
                            <span>{grade.teacher}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl">{grade.grade}/20</div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                            {grade.grade >= 15 ? (
                              <>
                                <TrendingUp className="size-3 text-green-600" />
                                <span className="text-green-600">Excellent</span>
                              </>
                            ) : grade.grade >= 12 ? (
                              <>
                                <Target className="size-3 text-blue-600" />
                                <span className="text-blue-600">Bien</span>
                              </>
                            ) : (
                              <>
                                <AlertCircle className="size-3 text-orange-600" />
                                <span className="text-orange-600">Moyen</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <Progress value={grade.grade * 5} className="mt-3" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <CardTitle>Emploi du temps</CardTitle>
                <CardDescription>Votre planning de la semaine</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {schedule.map((item, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Calendar className="size-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4>{item.subject}</h4>
                            <Badge>{item.day}</Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="size-4" />
                              {item.time}
                            </div>
                            <div className="flex items-center gap-1">
                              <BookOpen className="size-4" />
                              {item.room}
                            </div>
                            <div className="flex items-center gap-1">
                              <GraduationCap className="size-4" />
                              {item.teacher}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Materials/Supports Tab */}
          <TabsContent value="materials">
            <Card>
              <CardHeader>
                <CardTitle>Supports de cours</CardTitle>
                <CardDescription>Documents partagés par vos enseignants</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {courseMaterials.map((material) => (
                    <div key={material.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <FileText className="size-5 text-blue-600" />
                        </div>
                        <div>
                          <p>{material.title}</p>
                          <div className="flex gap-2 text-sm text-muted-foreground mt-1">
                            <span>{material.course}</span>
                            <span>•</span>
                            <span>{material.type}</span>
                            <span>•</span>
                            <span>{material.size}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Publié le {material.date}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="size-4 mr-2" />
                        Télécharger
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Messagerie</CardTitle>
                <CardDescription>{unreadMessages} messages non lus</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {messages.map((message) => (
                    <div key={message.id} className={`p-4 border rounded-lg cursor-pointer hover:shadow-md transition-shadow ${
                      message.unread ? 'bg-blue-50/50 border-blue-200' : ''
                    }`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Mail className="size-4" />
                            <p className="font-medium">{message.from}</p>
                            {message.unread && <Badge variant="default" className="text-xs">Nouveau</Badge>}
                          </div>
                          <p className="text-sm mt-1">{message.subject}</p>
                          {message.course && (
                            <Badge variant="outline" className="mt-2">{message.course}</Badge>
                          )}
                          <p className="text-xs text-muted-foreground mt-2">{message.date}</p>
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

            <Card>
              <CardHeader>
                <CardTitle>Contacter un enseignant</CardTitle>
                <CardDescription>Envoyez un message à vos professeurs</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label>Destinataire</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un enseignant" />
                      </SelectTrigger>
                      <SelectContent>
                        {grades.map((grade, index) => (
                          <SelectItem key={index} value={`teacher-${index}`}>
                            {grade.teacher} - {grade.subject}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Objet</Label>
                    <Input placeholder="Ex: Question sur le TP3" />
                  </div>
                  <div className="space-y-2">
                    <Label>Message</Label>
                    <Textarea placeholder="Écrivez votre message..." className="min-h-[120px]" />
                  </div>
                  <Button className="w-full">
                    <Send className="size-4 mr-2" />
                    Envoyer le message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Mes Documents</CardTitle>
                <CardDescription>Téléchargez vos attestations et certificats</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Attestation d'inscription 2025-2026", date: "2 janvier 2026" },
                    { name: "Relevé de notes Semestre 1", date: "20 décembre 2025" },
                    { name: "Certificat de scolarité", date: "15 décembre 2025" },
                    { name: "Carte d'étudiant", date: "1 septembre 2025" },
                  ].map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors">
                      <div className="flex items-center gap-3">
                        <FileText className="size-5 text-blue-600" />
                        <div>
                          <p>{doc.name}</p>
                          <p className="text-sm text-muted-foreground">Généré le {doc.date}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="size-4 mr-2" />
                        Télécharger
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Requests Tab */}
          <TabsContent value="requests">
            <Card>
              <CardHeader>
                <CardTitle>Demandes administratives</CardTitle>
                <CardDescription>Soumettez vos demandes en ligne</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label>Type de demande</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="attestation">Attestation de scolarité</SelectItem>
                        <SelectItem value="releve">Relevé de notes</SelectItem>
                        <SelectItem value="stage">Convention de stage</SelectItem>
                        <SelectItem value="justificatif">Justificatif d'absence</SelectItem>
                        <SelectItem value="autres">Autres</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Message</Label>
                    <Textarea
                      placeholder="Décrivez votre demande en détail..."
                      className="min-h-[120px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Pièce jointe (optionnel)</Label>
                    <Input type="file" />
                  </div>
                  <Button className="w-full">
                    <Send className="size-4 mr-2" />
                    Soumettre la demande
                  </Button>
                </form>

                <Separator className="my-6" />

                <div>
                  <h4 className="mb-4">Mes demandes en cours</h4>
                  <div className="space-y-3">
                    {[
                      { type: "Attestation de scolarité", status: "En cours", date: "4 janvier 2026" },
                      { type: "Relevé de notes", status: "Approuvé", date: "20 décembre 2025" },
                      { type: "Justificatif d'absence", status: "En cours", date: "2 janvier 2026" },
                    ].map((request, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <p>{request.type}</p>
                            <p className="text-sm text-muted-foreground">Demandé le {request.date}</p>
                          </div>
                          <Badge variant={
                            request.status === "Approuvé" ? "default" : 
                            request.status === "En cours" ? "secondary" :
                            "destructive"
                          }>
                            {request.status}
                          </Badge>
                        </div>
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
