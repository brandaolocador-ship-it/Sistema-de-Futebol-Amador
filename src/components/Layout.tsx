import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, User, LayoutDashboard, Users, Trophy } from "lucide-react";

const SoccerBall = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m12 12-4.3 3.1" />
    <path d="m12 12 4.3 3.1" />
    <path d="M12 12V7" />
    <path d="M12 7 8.5 4.5" />
    <path d="M12 7l3.5-2.5" />
    <path d="M7.7 15.1 4.5 14" />
    <path d="M16.3 15.1 19.5 14" />
    <path d="m12 22-.1-4.9" />
  </svg>
);

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-neutral-50 font-sans">
      <nav className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-8">
              <Link to="/" className="text-xl font-bold tracking-tight text-neutral-900 flex items-center gap-2">
                <SoccerBall className="w-6 h-6 text-neutral-900 animate-bounce-slow" />
                Sistema de Gestão de Futebol Amador
              </Link>
              {user && (
                <div className="hidden md:flex items-center gap-6">
                  <Link to="/dashboard" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 flex items-center gap-2">
                    <LayoutDashboard className="w-4 h-4" />
                    Minhas Peladas
                  </Link>
                  <Link to="/players" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Meus Jogadores
                  </Link>
                </div>
              )}
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <Link to="/profile" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {user.name}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-neutral-400 hover:text-red-600 transition-colors"
                    title="Sair"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <Link to="/login" className="text-sm font-medium text-neutral-600 hover:text-neutral-900">
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 bg-neutral-900 text-white rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors"
                  >
                    Cadastrar
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
