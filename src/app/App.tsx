import { useState } from "react";
import LoginPage from "./components/LoginPage";
import StudentDashboard from "./components/StudentDashboard";
import TeacherDashboard from "./components/TeacherDashboard";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  const [currentUser, setCurrentUser] = useState<{
    role: "student" | "teacher" | "admin";
    name: string;
    id: string;
  } | null>(null);

  const handleLogin = (role: "student" | "teacher" | "admin", name: string, id: string) => {
    setCurrentUser({ role, name, id });
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <>
      {currentUser.role === "student" && (
        <StudentDashboard user={currentUser} onLogout={handleLogout} />
      )}
      {currentUser.role === "teacher" && (
        <TeacherDashboard user={currentUser} onLogout={handleLogout} />
      )}
      {currentUser.role === "admin" && (
        <AdminDashboard user={currentUser} onLogout={handleLogout} />
      )}
    </>
  );
}
