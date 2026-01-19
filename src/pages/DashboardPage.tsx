import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserHeader } from "@/components/UserHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { SOSButton } from "@/components/SOSButton";
import { GabonLogo } from "@/components/GabonLogo";
import {
  Lock,
  Building2,
  GraduationCap,
  Wallet,
  FileText,
  Users,
  Bell,
  Calendar,
} from "lucide-react";

const mockUser = {
  name: "Jean-Pierre Moussavou",
  nip: "GAB-2024-123456",
  status: "Régulier",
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
  {
    icon: FileText,
    title: "Passeport renouvelé",
    time: "Il y a 2 jours",
  },
  {
    icon: Users,
    title: "Recensement validé",
    time: "Il y a 1 semaine",
  },
  {
    icon: Bell,
    title: "Alerte communauté",
    time: "Il y a 3 jours",
  },
];

export default function DashboardPage() {
  const navigate = useNavigate();

  const handleSOSClick = () => {
    navigate("/sos");
  };

  return (
    <div className="min-h-screen bg-background">
      <UserHeader user={mockUser} />

      <main className="p-4 pb-24 space-y-6">
        {/* Welcome Section */}
        <section className="relative p-5 rounded-2xl gabon-gradient border border-border/30 overflow-hidden">
          <div className="absolute inset-0 network-pattern opacity-20" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm text-gold">Bienvenue,</p>
              <h1 className="text-2xl font-serif font-bold text-foreground">
                {mockUser.name.split(" ")[0]}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                📍 Résident {mockUser.location}
              </p>
            </div>
            <GabonLogo size="sm" showText={false} />
          </div>
        </section>

        {/* Services Grid */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Services</h2>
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
          <h2 className="text-lg font-semibold text-foreground">Activité Récente</h2>
          <div className="space-y-2">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/50 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-navy-light/50 flex items-center justify-center">
                  <activity.icon className="w-5 h-5 text-gold" strokeWidth={1.5} />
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
          <div className="p-4 rounded-xl bg-emerald/10 border border-emerald/30">
            <p className="text-2xl font-bold text-emerald">4</p>
            <p className="text-xs text-emerald/80">Documents certifiés</p>
          </div>
          <div className="p-4 rounded-xl bg-gold/10 border border-gold/30">
            <p className="text-2xl font-bold text-gold">Active</p>
            <p className="text-xs text-gold/80">Statut CNI</p>
          </div>
        </section>
      </main>

      <SOSButton onClick={handleSOSClick} />
    </div>
  );
}
