import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GabonLogo } from "@/components/GabonLogo";
import {
  ArrowLeft,
  Users,
  AlertTriangle,
  TrendingUp,
  Send,
  MapPin,
  Bell,
  Activity,
  DollarSign,
  GraduationCap,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

const stats = [
  {
    label: "Citoyens enregistrés",
    value: "3,847",
    change: "+124 ce mois",
    icon: Users,
    color: "gold",
  },
  {
    label: "Étudiants recensés",
    value: "1,250",
    change: "+89 ce mois",
    icon: GraduationCap,
    color: "emerald",
  },
  {
    label: "Alertes SOS actives",
    value: "2",
    change: "Urgent",
    icon: AlertTriangle,
    color: "destructive",
  },
  {
    label: "Recettes numériques",
    value: "2.4M RWF",
    change: "+15% vs mois dernier",
    icon: DollarSign,
    color: "gold",
  },
];

const sosAlerts = [
  {
    id: "1",
    name: "Marie Ndong",
    location: "Kigali Centre",
    time: "Il y a 5 min",
    status: "active",
  },
  {
    id: "2",
    name: "Paul Obame",
    location: "Nyamirambo",
    time: "Il y a 12 min",
    status: "responding",
  },
];

const citizenLocations = [
  { x: 30, y: 40, status: "regular" },
  { x: 45, y: 55, status: "regular" },
  { x: 60, y: 35, status: "sos" },
  { x: 25, y: 60, status: "regular" },
  { x: 70, y: 45, status: "regular" },
  { x: 55, y: 70, status: "sos" },
  { x: 40, y: 30, status: "regular" },
  { x: 65, y: 60, status: "regular" },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [alertMessage, setAlertMessage] = useState("");

  const handleSendAlert = () => {
    // Simulate sending alert
    setAlertMessage("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center gap-4 p-4 border-b border-gold/30 bg-navy-deep/90 backdrop-blur-sm">
        <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 flex items-center gap-3">
          <GabonLogo size="sm" showText={false} />
          <div>
            <h1 className="text-lg font-serif font-bold text-foreground">
              Dashboard Ambassadeur
            </h1>
            <p className="text-xs text-gold">Ambassade du Gabon - Kigali</p>
          </div>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="sovereign" size="sm">
              <Bell className="w-4 h-4" />
              Diffuser
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="font-serif">Alerte Communauté</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Textarea
                placeholder="Rédigez votre message..."
                value={alertMessage}
                onChange={(e) => setAlertMessage(e.target.value)}
                className="min-h-24 bg-navy-medium border-border"
              />
              <Button variant="sovereign" className="w-full" onClick={handleSendAlert}>
                <Send className="w-4 h-4" />
                Envoyer à tous les citoyens
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </header>

      <div className="p-4 space-y-6">
        {/* Stats Grid */}
        <section className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl bg-card border border-border animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <stat.icon
                  className={`w-5 h-5 ${
                    stat.color === "gold"
                      ? "text-gold"
                      : stat.color === "emerald"
                      ? "text-emerald"
                      : "text-destructive"
                  }`}
                />
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p
                className={`text-xs mt-1 ${
                  stat.color === "destructive" ? "text-destructive" : "text-emerald"
                }`}
              >
                {stat.change}
              </p>
            </div>
          ))}
        </section>

        {/* Map Section */}
        <section className="space-y-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <MapPin className="w-5 h-5 text-gold" />
            Carte des Citoyens - Rwanda
          </h3>
          <div className="relative h-64 rounded-xl border border-border bg-navy-medium overflow-hidden">
            {/* Map background */}
            <div className="absolute inset-0 network-pattern opacity-30" />
            
            {/* Simulated map with citizen dots */}
            {citizenLocations.map((loc, index) => (
              <div
                key={index}
                className={`absolute w-3 h-3 rounded-full ${
                  loc.status === "sos"
                    ? "bg-destructive animate-pulse"
                    : "bg-emerald"
                }`}
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              />
            ))}

            {/* Legend */}
            <div className="absolute bottom-3 left-3 flex gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-emerald" />
                <span className="text-muted-foreground">Régulier</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                <span className="text-muted-foreground">SOS</span>
              </div>
            </div>
          </div>
        </section>

        {/* Active SOS Alerts */}
        <section className="space-y-3">
          <h3 className="font-semibold text-destructive flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Alertes SOS Actives
          </h3>
          <div className="space-y-2">
            {sosAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/30"
              >
                <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-destructive animate-pulse" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{alert.name}</p>
                  <p className="text-sm text-muted-foreground">{alert.location}</p>
                  <p className="text-xs text-destructive">{alert.time}</p>
                </div>
                <Button variant="sos" size="sm">
                  Répondre
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Revenue Chart Placeholder */}
        <section className="space-y-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-gold" />
            Recettes Services Numériques
          </h3>
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="flex items-end gap-2 h-32">
              {[40, 65, 45, 80, 55, 90, 70].map((height, index) => (
                <div
                  key={index}
                  className="flex-1 bg-gradient-to-t from-gold/30 to-gold rounded-t transition-all duration-500"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Lun</span>
              <span>Mar</span>
              <span>Mer</span>
              <span>Jeu</span>
              <span>Ven</span>
              <span>Sam</span>
              <span>Dim</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
