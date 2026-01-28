import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { GraduationCap, BookOpen, ShieldCheck } from "lucide-react";

interface LoginPageProps {
  onLogin: (role: "student" | "teacher" | "admin", name: string, id: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<"student" | "teacher" | "admin" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole) {
      // Mock login - in production this would call an API
      const mockUsers = {
        student: { name: "Marie Dupont", id: "STU001" },
        teacher: { name: "Prof. Jean Martin", id: "TCH001" },
        admin: { name: "Sophie Laurent", id: "ADM001" },
      };
      const user = mockUsers[selectedRole];
      onLogin(selectedRole, user.name, user.id);
    }
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <GraduationCap className="size-16 text-blue-600" />
            </div>
            <h1 className="text-4xl mb-2">Portail Universitaire</h1>
            <p className="text-muted-foreground">
              Bienvenue sur votre plateforme numérique universitaire
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card
              className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-blue-500"
              onClick={() => setSelectedRole("student")}
            >
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-blue-100 rounded-full">
                    <GraduationCap className="size-12 text-blue-600" />
                  </div>
                </div>
                <CardTitle>Étudiant</CardTitle>
                <CardDescription>
                  Accédez à vos notes, emplois du temps et services
                </CardDescription>
              </CardHeader>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-green-500"
              onClick={() => setSelectedRole("teacher")}
            >
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-green-100 rounded-full">
                    <BookOpen className="size-12 text-green-600" />
                  </div>
                </div>
                <CardTitle>Enseignant</CardTitle>
                <CardDescription>
                  Gérez vos cours, notes et plannings
                </CardDescription>
              </CardHeader>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-purple-500"
              onClick={() => setSelectedRole("admin")}
            >
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-purple-100 rounded-full">
                    <ShieldCheck className="size-12 text-purple-600" />
                  </div>
                </div>
                <CardTitle>Administration</CardTitle>
                <CardDescription>
                  Administrez la plateforme et les utilisateurs
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  const roleConfig = {
    student: { color: "blue", icon: GraduationCap, title: "Espace Étudiant" },
    teacher: { color: "green", icon: BookOpen, title: "Espace Enseignant" },
    admin: { color: "purple", icon: ShieldCheck, title: "Espace Administration" },
  };

  const config = roleConfig[selectedRole];
  const Icon = config.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className={`p-4 bg-${config.color}-100 rounded-full`}>
              <Icon className={`size-12 text-${config.color}-600`} />
            </div>
          </div>
          <CardTitle>{config.title}</CardTitle>
          <CardDescription>Connectez-vous à votre compte</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="votre.email@universite.fr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setSelectedRole(null)}
              >
                Retour
              </Button>
              <Button type="submit" className="flex-1">
                Se connecter
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
