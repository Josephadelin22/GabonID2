import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GabonLogo } from "@/components/GabonLogo";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  Filter,
  Shield,
  Clock,
  Eye,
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
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marie",
    location: "Kigali Centre",
    coordinates: "-1.9403, 29.8739",
    time: "Il y a 5 min",
    status: "active",
    bloodType: "A+",
  },
  {
    id: "2",
    name: "Paul Obame",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Paul",
    location: "Nyamirambo",
    coordinates: "-1.9756, 30.0344",
    time: "Il y a 12 min",
    status: "responding",
    bloodType: "O-",
  },
];

const citizenLocations = [
  { x: 30, y: 40, status: "regular", type: "citizen" },
  { x: 45, y: 55, status: "regular", type: "student" },
  { x: 60, y: 35, status: "sos", type: "citizen" },
  { x: 25, y: 60, status: "regular", type: "student" },
  { x: 70, y: 45, status: "regular", type: "citizen" },
  { x: 55, y: 70, status: "sos", type: "citizen" },
  { x: 40, y: 30, status: "regular", type: "student" },
  { x: 65, y: 60, status: "regular", type: "citizen" },
  { x: 35, y: 50, status: "regular", type: "student" },
  { x: 50, y: 40, status: "regular", type: "student" },
];

const auditLogs = [
  { action: "Consultation profil", user: "Admin Koumba", target: "Jean-Pierre M.", time: "10:45" },
  { action: "Envoi notification", user: "Admin Koumba", target: "Tous les citoyens", time: "09:30" },
  { action: "Export données", user: "Ambassadeur", target: "Liste boursiers ANBG", time: "08:15" },
  { action: "Réponse SOS", user: "Agent Mba", target: "Marie Ndong", time: "07:55" },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [alertMessage, setAlertMessage] = useState("");
  const [filter, setFilter] = useState("all");
  const [showAuditLog, setShowAuditLog] = useState(false);

  const handleSendAlert = () => {
    setAlertMessage("");
  };

  const filteredLocations = citizenLocations.filter((loc) => {
    if (filter === "all") return true;
    if (filter === "students") return loc.type === "student";
    if (filter === "sos") return loc.status === "sos";
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center gap-4 p-4 border-b border-gold/30 bg-navy-deep/95 backdrop-blur-sm">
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
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="border-gold/30"
            onClick={() => setShowAuditLog(true)}
          >
            <Shield className="w-4 h-4" />
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="sovereign" size="sm">
                <Bell className="w-4 h-4" />
                Diffuser
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-gold/30">
              <DialogHeader>
                <DialogTitle className="font-serif flex items-center gap-2">
                  <Send className="w-5 h-5 text-gold" />
                  Alerte Communauté
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Envoyez une notification Push collective à tous les citoyens gabonais au Rwanda
                </p>
                <Textarea
                  placeholder="Rédigez votre message..."
                  value={alertMessage}
                  onChange={(e) => setAlertMessage(e.target.value)}
                  className="min-h-24 glass-surface border-gold/30"
                />
                <Button variant="sovereign" className="w-full" onClick={handleSendAlert}>
                  <Send className="w-4 h-4" />
                  Envoyer à tous les citoyens ({citizenLocations.length})
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <div className="p-4 space-y-6 pb-24">
        {/* Stats Grid */}
        <section className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl glass-card border border-gold/20 animate-fade-in`}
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

        {/* Map Section with Filters */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold" />
              Carte des Citoyens - Rwanda
            </h3>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-40 h-8 text-xs glass-surface border-gold/30">
                <Filter className="w-3 h-3 mr-1" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="glass-card border-gold/30">
                <SelectItem value="all">Tous les citoyens</SelectItem>
                <SelectItem value="students">Boursiers ANBG</SelectItem>
                <SelectItem value="sos">Alertes SOS</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="relative h-64 rounded-xl border border-gold/30 glass-card overflow-hidden">
            {/* Map background */}
            <div className="absolute inset-0 network-pattern opacity-30" />
            
            {/* Simulated map with citizen dots */}
            {filteredLocations.map((loc, index) => (
              <div
                key={index}
                className={`absolute w-3 h-3 rounded-full transition-all duration-300 ${
                  loc.status === "sos"
                    ? "bg-destructive glow-sos"
                    : loc.type === "student"
                    ? "bg-emerald"
                    : "bg-gold/70"
                }`}
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              />
            ))}

            {/* Legend */}
            <div className="absolute bottom-3 left-3 flex gap-4 text-xs glass-surface rounded-lg px-3 py-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-gold/70" />
                <span className="text-muted-foreground">Citoyen</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-emerald" />
                <span className="text-muted-foreground">Boursier ANBG</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                <span className="text-muted-foreground">SOS</span>
              </div>
            </div>

            {/* Count overlay */}
            <div className="absolute top-3 right-3 glass-surface rounded-lg px-3 py-2 text-xs">
              <span className="text-gold font-bold">{filteredLocations.length}</span>
              <span className="text-muted-foreground"> affichés</span>
            </div>
          </div>
        </section>

        {/* Active SOS Alerts with Photos */}
        <section className="space-y-3">
          <h3 className="font-semibold text-destructive flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Alertes SOS Actives
          </h3>
          <div className="space-y-2">
            {sosAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-4 rounded-xl glass-card border border-destructive/30"
              >
                <div className="flex items-center gap-3">
                  <img 
                    src={alert.photo} 
                    alt={alert.name}
                    className="w-12 h-12 rounded-full border-2 border-destructive"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{alert.name}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {alert.location}
                    </div>
                    <p className="text-xs text-destructive">{alert.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Sang</p>
                    <p className="font-bold text-destructive">{alert.bloodType}</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button variant="sos" size="sm" className="flex-1">
                    <Activity className="w-4 h-4" />
                    Répondre
                  </Button>
                  <Button variant="outline" size="sm" className="border-gold/30">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Revenue Chart */}
        <section className="space-y-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-gold" />
            Recettes Services Numériques
          </h3>
          <div className="p-4 rounded-xl glass-card border border-gold/20">
            <div className="flex items-end gap-2 h-32">
              {[40, 65, 45, 80, 55, 90, 70].map((height, index) => (
                <div
                  key={index}
                  className="flex-1 bg-gradient-to-t from-gold/30 to-gold rounded-t transition-all duration-500 hover:from-gold/50 hover:to-gold"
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

      {/* State Footer */}
      <div className="state-footer">
        Propriété de l'État Gabonais - Sécurisé par INOV E-TECH
      </div>

      {/* Audit Log Dialog */}
      <Dialog open={showAuditLog} onOpenChange={setShowAuditLog}>
        <DialogContent className="glass-card border-gold/30">
          <DialogHeader>
            <DialogTitle className="font-serif flex items-center gap-2">
              <Shield className="w-5 h-5 text-gold" />
              Journal des Audits
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Historique des accès et actions pour prévenir les abus
            </p>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {auditLogs.map((log, index) => (
                <div key={index} className="p-3 rounded-lg glass-surface border border-gold/10">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{log.action}</p>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {log.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <span>Par: <span className="text-gold">{log.user}</span></span>
                    <span>•</span>
                    <span>Sur: {log.target}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}