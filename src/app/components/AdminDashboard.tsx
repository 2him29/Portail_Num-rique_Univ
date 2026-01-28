import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import {
  ShieldCheck,
  Users,
  BarChart3,
  LogOut,
  Bell,
  Settings,
  TrendingUp,
  UserCheck,
  AlertCircle,
  FileText,
  Download,
  Upload,
  Search,
  Filter,
  Mail,
  Calendar,
  BookOpen,
  CheckCircle,
  XCircle,
  Clock,
  UserPlus,
  GraduationCap,
} from "lucide-react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Progress } from "./ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line, Area, AreaChart } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

interface AdminDashboardProps {
  user: { name: string; id: string };
  onLogout: () => void;
}

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data for statistics
  const attendanceData = [
    { name: "Lun", taux: 92 },
    { name: "Mar", taux: 88 },
    { name: "Mer", taux: 90 },
    { name: "Jeu", taux: 85 },
    { name: "Ven", taux: 78 },
  ];

  const departmentData = [
    { name: "Informatique", value: 245, color: "#3b82f6" },
    { name: "Gestion", value: 189, color: "#10b981" },
    { name: "Droit", value: 156, color: "#f59e0b" },
    { name: "Langues", value: 98, color: "#8b5cf6" },
  ];

  const enrollmentData = [
    { mois: "Sep", etudiants: 580 },
    { mois: "Oct", etudiants: 620 },
    { mois: "Nov", etudiants: 650 },
    { mois: "Dec", etudiants: 670 },
    { mois: "Jan", etudiants: 688 },
  ];



  const recentUsers = [
    { id: "STU245", name: "Alice Moreau", type: "Étudiant", status: "Actif", date: "5 jan 2026", email: "alice.m@univ.fr" },
    { id: "TCH089", name: "Marc Rousseau", type: "Enseignant", status: "Actif", date: "4 jan 2026", email: "m.rousseau@univ.fr" },
    { id: "STU246", name: "Thomas Girard", type: "Étudiant", status: "Actif", date: "3 jan 2026", email: "thomas.g@univ.fr" },
    { id: "STU247", name: "Julie Blanc", type: "Étudiant", status: "Inactif", date: "2 jan 2026", email: "julie.b@univ.fr" },
  ];

  const absences = [
    { student: "Marie Dupont", studentId: "STU001", class: "Master 1", date: "6 jan", hours: 2, justified: false, course: "Développement web" },
    { student: "Pierre Martin", studentId: "STU002", class: "Master 1", date: "6 jan", hours: 4, justified: true, course: "Systèmes distribués" },
    { student: "Sophie Bernard", studentId: "STU003", class: "Master 1", date: "5 jan", hours: 2, justified: false, course: "Cyber Sécurité" },
    { student: "Lucas Petit", studentId: "STU004", class: "Master 1", date: "5 jan", hours: 3, justified: true, course: "Compilation" },
  ];

  const pendingRequests = [
    { id: 1, student: "Emma Dubois", type: "Attestation de scolarité", date: "7 jan 2026", status: "En attente", priority: "normal" },
    { id: 2, student: "Alexandre Petit", type: "Convention de stage", date: "7 jan 2026", status: "En attente", priority: "urgent" },
    { id: 3, student: "Léa Martin", type: "Relevé de notes", date: "6 jan 2026", status: "En cours", priority: "normal" },
    { id: 4, student: "Hugo Bernard", type: "Justificatif d'absence", date: "6 jan 2026", status: "En attente", priority: "urgent" },
  ];

  const courses = [
    { id: 1, name: "Systèmes distribués", teacher: "Prof. Dubois", students: 52, status: "Actif", coefficient: 4 },
    { id: 2, name: "Développement web", teacher: "Prof. Martin", students: 45, status: "Actif", coefficient: 4 },
    { id: 3, name: "Cyber Sécurité", teacher: "Prof. Bernard", students: 48, status: "Actif", coefficient: 3 },
    { id: 4, name: "Compilation", teacher: "Prof. Rousseau", students: 50, status: "Actif", coefficient: 3 },
    { id: 5, name: "Gestion de projet", teacher: "Prof. Lefebvre", students: 45, status: "Actif", coefficient: 1 },
    { id: 6, name: "Cloud computing", teacher: "Prof. Laurent", students: 48, status: "Actif", coefficient: 1 },
    { id: 7, name: "Anglais", teacher: "Prof. Smith", students: 52, status: "Actif", coefficient: 1 },
  ];

  const totalStudents = departmentData.reduce((sum, dept) => sum + dept.value, 0);
  const pendingRequestsCount = pendingRequests.filter(r => r.status === "En attente").length;
  const urgentRequestsCount = pendingRequests.filter(r => r.priority === "urgent").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-violet-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <ShieldCheck className="size-8 text-purple-600" />
              </div>
              <div>
                <h1 className="text-xl">Portail Administration</h1>
                <p className="text-sm text-muted-foreground">{user.name} • {user.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {pendingRequestsCount > 0 && (
                <Badge variant="destructive">{pendingRequestsCount} demandes</Badge>
              )}
              {urgentRequestsCount > 0 && (
                <Badge variant="destructive">{urgentRequestsCount} urgent</Badge>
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
                Tableau de bord
              </TabsTrigger>
              <TabsTrigger value="users">
                <Users className="size-4 mr-2" />
                Utilisateurs
              </TabsTrigger>
              <TabsTrigger value="courses">
                <BookOpen className="size-4 mr-2" />
                Cours
              </TabsTrigger>
              <TabsTrigger value="absences">
                <UserCheck className="size-4 mr-2" />
                Absences
              </TabsTrigger>
              <TabsTrigger value="requests">
                <FileText className="size-4 mr-2" />
                Demandes
              </TabsTrigger>
              <TabsTrigger value="announcements">
                <Bell className="size-4 mr-2" />
                Annonces
              </TabsTrigger>

              <TabsTrigger value="reports">
                <Download className="size-4 mr-2" />
                Rapports
              </TabsTrigger>
              <TabsTrigger value="settings">
                <Settings className="size-4 mr-2" />
                Paramètres
              </TabsTrigger>
            </TabsList>
          </ScrollArea>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Total Étudiants</CardTitle>
                  <GraduationCap className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{totalStudents}</div>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="size-3" />
                    +12% ce mois
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Enseignants</CardTitle>
                  <Users className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">47</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Personnel actif
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Taux de présence</CardTitle>
                  <UserCheck className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">87%</div>
                  <Progress value={87} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Demandes en attente</CardTitle>
                  <AlertCircle className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{pendingRequestsCount}</div>
                  <Badge variant="destructive" className="mt-2">{urgentRequestsCount} urgentes</Badge>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Évolution des inscriptions</CardTitle>
                  <CardDescription>Nombre d'étudiants par mois</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={enrollmentData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mois" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="etudiants" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Assiduité de la semaine</CardTitle>
                  <CardDescription>Taux de présence par jour</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={attendanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="taux" fill="#8b5cf6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Répartition par département</CardTitle>
                  <CardDescription>Nombre d'étudiants</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={departmentData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name}: ${entry.value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {departmentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Demandes urgentes</CardTitle>
                  <CardDescription>À traiter en priorité</CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[250px]">
                    <div className="space-y-3">
                      {pendingRequests.filter(r => r.priority === "urgent").map((request) => (
                        <div key={request.id} className="p-3 border border-red-200 bg-red-50 rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-medium">{request.student}</p>
                              <p className="text-sm text-muted-foreground">{request.type}</p>
                            </div>
                            <Badge variant="destructive">Urgent</Badge>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="outline" className="flex-1">
                              <CheckCircle className="size-4 mr-2" />
                              Approuver
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1">
                              Voir
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Recent activity */}
            <Card>
              <CardHeader>
                <CardTitle>Utilisateurs récents</CardTitle>
                <CardDescription>Dernières inscriptions</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Nom</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>{user.id}</TableCell>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>
                          <Badge variant={user.type === "Enseignant" ? "secondary" : "default"}>
                            {user.type}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant={user.status === "Actif" ? "default" : "secondary"}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gestion des utilisateurs</CardTitle>
                <CardDescription>Rechercher et gérer les comptes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
                      <Input placeholder="Rechercher par nom, ID ou email..." className="pl-10" />
                    </div>
                    <Select>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous</SelectItem>
                        <SelectItem value="student">Étudiants</SelectItem>
                        <SelectItem value="teacher">Enseignants</SelectItem>
                        <SelectItem value="admin">Administrateurs</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Département" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous</SelectItem>
                        <SelectItem value="info">Informatique</SelectItem>
                        <SelectItem value="gestion">Gestion</SelectItem>
                        <SelectItem value="droit">Droit</SelectItem>
                        <SelectItem value="langues">Langues</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button>
                      <Filter className="size-4 mr-2" />
                      Filtrer
                    </Button>
                  </div>

                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Nom</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>STU001</TableCell>
                        <TableCell>Marie Dupont</TableCell>
                        <TableCell>marie.dupont@univ.fr</TableCell>
                        <TableCell><Badge>Étudiant</Badge></TableCell>
                        <TableCell><Badge variant="default">Actif</Badge></TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">Modifier</Button>
                            <Button variant="outline" size="sm">Détails</Button>
                            <Button variant="outline" size="sm">
                              <Mail className="size-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>TCH001</TableCell>
                        <TableCell>Prof. Jean Martin</TableCell>
                        <TableCell>j.martin@univ.fr</TableCell>
                        <TableCell><Badge variant="secondary">Enseignant</Badge></TableCell>
                        <TableCell><Badge variant="default">Actif</Badge></TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">Modifier</Button>
                            <Button variant="outline" size="sm">Détails</Button>
                            <Button variant="outline" size="sm">
                              <Mail className="size-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>STU002</TableCell>
                        <TableCell>Pierre Martin</TableCell>
                        <TableCell>p.martin@univ.fr</TableCell>
                        <TableCell><Badge>Étudiant</Badge></TableCell>
                        <TableCell><Badge variant="secondary">Inactif</Badge></TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">Modifier</Button>
                            <Button variant="outline" size="sm">Détails</Button>
                            <Button variant="outline" size="sm">
                              <Mail className="size-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>

                  <div className="flex items-center justify-between pt-4">
                    <p className="text-sm text-muted-foreground">Affichage de 1-10 sur 735 utilisateurs</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Précédent</Button>
                      <Button variant="outline" size="sm">Suivant</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ajouter un utilisateur</CardTitle>
                <CardDescription>Créer un nouveau compte</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Nom complet</Label>
                      <Input placeholder="Nom et prénom" />
                    </div>
                    <div className="space-y-2">
                      <Label>Type d'utilisateur</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="student">Étudiant</SelectItem>
                          <SelectItem value="teacher">Enseignant</SelectItem>
                          <SelectItem value="admin">Administrateur</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input type="email" placeholder="email@universite.fr" />
                    </div>
                    <div className="space-y-2">
                      <Label>Département</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="info">Informatique</SelectItem>
                          <SelectItem value="gestion">Gestion</SelectItem>
                          <SelectItem value="droit">Droit</SelectItem>
                          <SelectItem value="langues">Langues</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button className="w-full">
                    <UserPlus className="size-4 mr-2" />
                    Créer le compte
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gestion des cours</CardTitle>
                <CardDescription>Tous les cours de l'université</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Cours</TableHead>
                      <TableHead>Enseignant</TableHead>
                      <TableHead>Étudiants</TableHead>
                      <TableHead>Coefficient</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {courses.map((course) => (
                      <TableRow key={course.id}>
                        <TableCell>{course.name}</TableCell>
                        <TableCell>{course.teacher}</TableCell>
                        <TableCell>{course.students}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{course.coefficient}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="default">{course.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">Modifier</Button>
                            <Button variant="outline" size="sm">Stats</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ajouter un cours</CardTitle>
                <CardDescription>Créer un nouveau cours</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Nom du cours</Label>
                      <Input placeholder="Ex: Intelligence Artificielle" />
                    </div>
                    <div className="space-y-2">
                      <Label>Code du cours</Label>
                      <Input placeholder="Ex: INF301" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Enseignant</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dubois">Prof. Dubois</SelectItem>
                          <SelectItem value="martin">Prof. Martin</SelectItem>
                          <SelectItem value="bernard">Prof. Bernard</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Coefficient</Label>
                      <Input type="number" placeholder="1-5" />
                    </div>
                    <div className="space-y-2">
                      <Label>Semestre</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="s1">Semestre 1</SelectItem>
                          <SelectItem value="s2">Semestre 2</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button className="w-full">
                    <BookOpen className="size-4 mr-2" />
                    Créer le cours
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Absences Tab */}
          <TabsContent value="absences">
            <Card>
              <CardHeader>
                <CardTitle>Contrôle des absences</CardTitle>
                <CardDescription>Suivi des présences et absences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Select>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Département" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous</SelectItem>
                        <SelectItem value="info">Informatique</SelectItem>
                        <SelectItem value="gestion">Gestion</SelectItem>
                        <SelectItem value="droit">Droit</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Période" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="today">Aujourd'hui</SelectItem>
                        <SelectItem value="week">Cette semaine</SelectItem>
                        <SelectItem value="month">Ce mois</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Statut" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Toutes</SelectItem>
                        <SelectItem value="justified">Justifiées</SelectItem>
                        <SelectItem value="unjustified">Non justifiées</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline">
                      <Download className="size-4 mr-2" />
                      Exporter
                    </Button>
                  </div>

                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Étudiant</TableHead>
                        <TableHead>Cours</TableHead>
                        <TableHead>Classe</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Heures</TableHead>
                        <TableHead>Justifiée</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {absences.map((absence, index) => (
                        <TableRow key={index}>
                          <TableCell>{absence.studentId}</TableCell>
                          <TableCell>{absence.student}</TableCell>
                          <TableCell>{absence.course}</TableCell>
                          <TableCell>{absence.class}</TableCell>
                          <TableCell>{absence.date}</TableCell>
                          <TableCell>{absence.hours}h</TableCell>
                          <TableCell>
                            <Badge variant={absence.justified ? "default" : "destructive"}>
                              {absence.justified ? "Oui" : "Non"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">Détails</Button>
                              {!absence.justified && (
                                <Button variant="outline" size="sm">
                                  <CheckCircle className="size-4" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Requests Tab */}
          <TabsContent value="requests" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">En attente</CardTitle>
                  <Clock className="size-4 text-orange-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{pendingRequests.filter(r => r.status === "En attente").length}</div>
                  <p className="text-sm text-muted-foreground">À traiter</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">En cours</CardTitle>
                  <Clock className="size-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{pendingRequests.filter(r => r.status === "En cours").length}</div>
                  <p className="text-sm text-muted-foreground">En traitement</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Urgentes</CardTitle>
                  <AlertCircle className="size-4 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl">{urgentRequestsCount}</div>
                  <Badge variant="destructive" className="mt-2">Prioritaires</Badge>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Demandes administratives</CardTitle>
                <CardDescription>Gérer les demandes des étudiants</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingRequests.map((request) => (
                    <div key={request.id} className={`p-4 border rounded-lg ${
                      request.priority === "urgent" ? "border-red-200 bg-red-50" : ""
                    }`}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4>{request.student}</h4>
                            {request.priority === "urgent" && (
                              <Badge variant="destructive">Urgent</Badge>
                            )}
                            <Badge variant={
                              request.status === "En attente" ? "secondary" :
                              request.status === "En cours" ? "default" :
                              "outline"
                            }>
                              {request.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{request.type}</p>
                        </div>
                        <p className="text-sm text-muted-foreground">{request.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <CheckCircle className="size-4 mr-2" />
                          Approuver
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <XCircle className="size-4 mr-2" />
                          Refuser
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          Détails
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value="announcements">
            <Card>
              <CardHeader>
                <CardTitle>Diffuser une annonce</CardTitle>
                <CardDescription>Communiquer avec la communauté universitaire</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label>Titre de l'annonce</Label>
                    <Input placeholder="Titre accrocheur" />
                  </div>
                  <div className="space-y-2">
                    <Label>Destinataires</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous</SelectItem>
                        <SelectItem value="students">Étudiants uniquement</SelectItem>
                        <SelectItem value="teachers">Enseignants uniquement</SelectItem>
                        <SelectItem value="department">Par département</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Priorité</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Niveau de priorité" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Faible</SelectItem>
                        <SelectItem value="medium">Moyenne</SelectItem>
                        <SelectItem value="high">Élevée - Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Contenu</Label>
                    <Textarea
                      placeholder="Rédigez votre message..."
                      className="min-h-[150px]"
                    />
                  </div>
                  <Button className="w-full">
                    <Bell className="size-4 mr-2" />
                    Publier l'annonce
                  </Button>
                </form>

                <Separator className="my-6" />

                <div>
                  <h4 className="mb-4">Annonces récentes</h4>
                  <div className="space-y-3">
                    {[
                      {
                        title: "Inscription aux examens",
                        date: "5 janvier 2026",
                        priority: "high",
                        recipients: "Tous les étudiants",
                      },
                      {
                        title: "Fermeture bibliothèque",
                        date: "4 janvier 2026",
                        priority: "medium",
                        recipients: "Tous",
                      },
                    ].map((announcement, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4>{announcement.title}</h4>
                              <Badge variant={announcement.priority === "high" ? "destructive" : "default"}>
                                {announcement.priority === "high" ? "Urgent" : "Normal"}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {announcement.date} • {announcement.recipients}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">Modifier</Button>
                            <Button variant="outline" size="sm">Supprimer</Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>



          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Générer des rapports</CardTitle>
                <CardDescription>Exportez vos données en différents formats</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4>Rapports académiques</h4>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="size-4 mr-2" />
                        Rapport de notes - Semestre 1
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="size-4 mr-2" />
                        Statistiques de présence
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="size-4 mr-2" />
                        Liste des étudiants par département
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="size-4 mr-2" />
                        Performance par cours
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4>Rapports administratifs</h4>
                    <div className="space-y-3">

                      <Button variant="outline" className="w-full justify-start">
                        <Download className="size-4 mr-2" />
                        Inscriptions et effectifs
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="size-4 mr-2" />
                        Demandes traitées
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="size-4 mr-2" />
                        Activité du personnel
                      </Button>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div>
                  <h4 className="mb-4">Rapport personnalisé</h4>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Type de rapport</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="academic">Académique</SelectItem>

                            <SelectItem value="attendance">Présence</SelectItem>
                            <SelectItem value="custom">Personnalisé</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Format</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Format" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pdf">PDF</SelectItem>
                            <SelectItem value="excel">Excel</SelectItem>
                            <SelectItem value="csv">CSV</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Date début</Label>
                        <Input type="date" />
                      </div>
                      <div className="space-y-2">
                        <Label>Date fin</Label>
                        <Input type="date" />
                      </div>
                    </div>
                    <Button className="w-full">
                      <Download className="size-4 mr-2" />
                      Générer le rapport
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Paramètres de la plateforme</CardTitle>
                <CardDescription>Configuration générale</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4>Informations de l'université</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Nom de l'établissement</Label>
                        <Input defaultValue="Université Privée" />
                      </div>
                      <div className="space-y-2">
                        <Label>Email de contact</Label>
                        <Input defaultValue="contact@universite.fr" />
                      </div>
                      <div className="space-y-2">
                        <Label>Téléphone</Label>
                        <Input defaultValue="+33 1 23 45 67 89" />
                      </div>
                      <div className="space-y-2">
                        <Label>Année académique</Label>
                        <Input defaultValue="2025-2026" />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4>Paramètres académiques</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Note de passage</Label>
                        <Input type="number" defaultValue="10" />
                      </div>
                      <div className="space-y-2">
                        <Label>Nombre d'absences autorisées</Label>
                        <Input type="number" defaultValue="3" />
                      </div>
                      <div className="space-y-2">
                        <Label>Durée d'une séance (heures)</Label>
                        <Input type="number" defaultValue="2" />
                      </div>
                      <div className="space-y-2">
                        <Label>Nombre de semestres</Label>
                        <Input type="number" defaultValue="2" />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4>Notifications</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p>Notifications par email</p>
                          <p className="text-sm text-muted-foreground">Recevoir les alertes importantes</p>
                        </div>
                        <input type="checkbox" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p>Alertes d'absence</p>
                          <p className="text-sm text-muted-foreground">Notifier les absences répétées</p>
                        </div>
                        <input type="checkbox" defaultChecked />
                      </div>

                    </div>
                  </div>

                  <Button className="w-full">
                    <Settings className="size-4 mr-2" />
                    Enregistrer les modifications
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
