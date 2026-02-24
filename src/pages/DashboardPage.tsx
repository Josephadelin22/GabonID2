import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserHeader } from "@/components/UserHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { SOSButton } from "@/components/SOSButton";
import { GabonLogo } from "@/components/GabonLogo";
import { Button } from "@/components/ui/button";
import {
  Lock,
  Building2,
  GraduationCap,
  Wallet,
  FileText,
  Users,
  Bell,
  Calendar,
  MapPin,
  CheckCircle2,
  Fingerprint,
} from "lucide-react";

const mockUser = {
  name: "Jean-Pierre Moussavou",
  nip: "GAB-2024-123456",
  status: "Vérifié - Résident Kigali",
  location: "Kigali, Rwanda",
};

const services = [
  {
    id: "vault",
    icon: Lock,
    title: "Coffre-Fort",
    description: "Documents chiffrés et certifiés blockchain",
    badge: "Sécurisé",
    variant: "gold" as const,
    path: "/vault",
  },
  {
    id: "consular",
    icon: Building2,
    title: "Service Consulaire",
    description: "Recensement et demande de passeport",
    variant: "default" as const,
    path: "/consular",
  },
  {
    id: "academic",
    icon: GraduationCap,
    title: "Académie & Bourses",
    description: "Connexion directe avec l'ANBG",
    badge: "ANBG",
    variant: "emerald" as const,
    path: "/academic",
  },
  {
    id: "payment",
    icon: Wallet,
    title: "Paiement",
    description: "Frais consulaires et factures",
    variant: "default" as const,
    path: "/payment",
  },
];

const recentActivity = [
  { icon: FileText, title: "Passeport renouvelé", time: "Il y a 2 jours" },
  { icon: Users, title: "Recensement validé", time: "Il y a 1 semaine" },
  { icon: Bell, title: "Alerte communauté", time: "Il y a 3 jours" },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const [daysRemaining] = useState(45);

  const handleSOSClick = () => navigate("/sos");

  const handleCheckin = () => {
    alert("Check-in en cours... GPS et reconnaissance faciale activés.");
  };

  const totalDays = 180;
  const progress = ((totalDays - daysRemaining) / totalDays) * 100;
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="min-h-screen bg-background imigongo-pattern">
      <UserHeader user={mockUser} />

      <main className="relative z-10 p-4 pb-24 space-y-6">
        {/* Welcome Section */}
        <section className="relative p-5 rounded-2xl glass-card overflow-hidden border border-primary/10">
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm text-jaune font-medium">Bienvenue,</p>
              <h1 className="text-2xl font-serif font-bold text-foreground">
                {mockUser.name.split(" ")[0]}
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <CheckCircle2 className="w-4 h-4 text-emerald" />
                <p className="text-sm text-emerald font-medium">{mockUser.status}</p>
              </div>
            </div>
            <GabonLogo size="sm" showText={false} />
          </div>
        </section>

        {/* Check-in Countdown */}
        <section className="p-5 rounded-2xl glass-card border border-primary/10">
          <div className="flex items-center gap-4">
            <div className="relative w-24 h-24 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="48" cy="48" r="40" stroke="hsl(var(--border))" strokeWidth="6" fill="none" />
                <circle
                  cx="48" cy="48" r="40"
                  stroke="url(#countdownGradient)"
                  strokeWidth="6" fill="none" strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="countdown-circle transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="countdownGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(49, 97%, 54%)" />
                    <stop offset="100%" stopColor="hsl(163, 100%, 30%)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-jaune">{daysRemaining}</span>
                <span className="text-xs text-muted-foreground">jours</span>
              </div>
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Check-in Semestriel</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Prochain recensement obligatoire dans {daysRemaining} jours
              </p>
              <Button variant="emerald" size="sm" className="mt-3" onClick={handleCheckin}>
                <Fingerprint className="w-4 h-4" />
                Faire mon Check-in
              </Button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4 pt-3 border-t border-border">
            <MapPin className="w-3 h-3 inline mr-1" />
            Confirmation GPS + reconnaissance faciale requise
          </p>
        </section>

        {/* Services Grid */}
        <section className="space-y-3">
          <h2 className="text-lg font-serif font-semibold text-foreground">Services</h2>
          <div className="grid grid-cols-2 gap-3">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.description}
                badge={service.badge}
                variant={service.variant}
                onClick={() => navigate(service.path)}
              />
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="space-y-3">
          <h2 className="text-lg font-serif font-semibold text-foreground">Activité Récente</h2>
          <div className="space-y-2">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-xl glass-surface border border-border/50 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-jaune/10 flex items-center justify-center">
                  <activity.icon className="w-5 h-5 text-jaune" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
                <Calendar className="w-4 h-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </section>

        {/* Quick Stats */}
        <section className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-xl glass-surface border border-emerald/20">
            <p className="text-2xl font-bold text-emerald">4</p>
            <p className="text-xs text-emerald/80">Documents certifiés</p>
          </div>
          <div className="p-4 rounded-xl glass-surface border border-jaune/20">
            <p className="text-2xl font-bold text-jaune">Active</p>
            <p className="text-xs text-jaune/80">Statut CNI</p>
          </div>
        </section>
      </main>

      <div className="state-footer">
        Propriété de l'État Gabonais - Sécurisé par INOV E-TECH
      </div>

      <SOSButton onClick={handleSOSClick} />
    </div>
  );
}
