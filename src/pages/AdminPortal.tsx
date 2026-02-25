import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GabonLogo } from "@/components/GabonLogo";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ArrowLeft,
  Users,
  AlertTriangle,
  Send,
  MapPin,
  Bell,
  Activity,
  Eye,
  Shield,
  Clock,
  FileText,
  Download,
  PenTool,
  UserCog,
  UserPlus,
  UserMinus,
  GraduationCap,
  MessageSquare,
  Filter,
  Phone,
  Heart,
  CheckCircle2,
  XCircle,
  ClipboardCheck,
  Flag,
  LogOut,
  Loader2,
  Wallet,
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────
type PortalTab = "overview" | "admins" | "documents" | "sos" | "checkins" | "contacts" | "audit";

// ─── Mock data (will be replaced by DB queries) ────────────
const stats = [
  { label: "Citoyens", value: "3,847", icon: Users, color: "jaune" },
  { label: "Étudiants", value: "1,250", icon: GraduationCap, color: "emerald" },
  { label: "SOS Actifs", value: "2", icon: AlertTriangle, color: "destructive" },
  { label: "Admins", value: "5", icon: UserCog, color: "jaune" },
];

// adminUsers is now fetched from DB - see dbAdmins state below

const pendingDocuments = [
  { id: "1", title: "Passeport - Renouvellement", citizen: "Marie Ndong", status: "pending", date: "22/02/2026", priority: "normal" },
  { id: "2", title: "Certificat de Naissance", citizen: "Paul Obame", status: "pending", date: "20/02/2026", priority: "urgent" },
  { id: "3", title: "Licence ANBG", citizen: "Claire Nze", status: "flagged", date: "18/02/2026", priority: "normal" },
];

const sosCases = [
  { id: "1", name: "Marie Ndong", location: "Kigali Centre", time: "Il y a 5 min", status: "active", bloodType: "A+", phone: "+250 78 XXX XXX", emergency: "Jean Ndong (Père)", lat: -1.9403, lng: 29.8739, isStudent: false },
  { id: "2", name: "Paul Obame", location: "Nyamirambo", time: "Il y a 12 min", status: "responding", bloodType: "O-", phone: "+250 72 XXX XXX", emergency: "Aline Obame (Sœur)", lat: -1.9756, lng: 30.0344, isStudent: true },
  { id: "3", name: "Claire Nze", location: "Kimihurura", time: "Il y a 1h", status: "resolved", bloodType: "B+", phone: "+250 73 XXX XXX", emergency: "Marc Nze", lat: -1.95, lng: 29.88, isStudent: false },
];

const checkinRecords = [
  { id: "1", name: "Jean Moussavou", semester: "S1 2026", date: "15/02/2026", status: "pending", location: "Kigali" },
  { id: "2", name: "Marie Ndong", semester: "S1 2026", date: "14/02/2026", status: "validated", location: "Kigali" },
  { id: "3", name: "Paul Obame", semester: "S1 2026", date: "13/02/2026", status: "pending", location: "Butare" },
  { id: "4", name: "Claire Nze", semester: "S1 2026", date: "12/02/2026", status: "flagged", location: "Kigali" },
];

const auditLogs = [
  { action: "Document signé", user: "Ambassadeur", target: "Passeport - Marie Ndong", time: "10:45", category: "documents" },
  { action: "Admin promu", user: "Ambassadeur", target: "Agent Nze", time: "09:30", category: "admin" },
  { action: "SOS traité", user: "Admin Koumba", target: "Paul Obame", time: "08:15", category: "sos" },
  { action: "Check-in validé", user: "Admin Mba", target: "Claire Nze", time: "07:55", category: "checkin" },
  { action: "Message envoyé", user: "Ambassadeur", target: "Étudiants ANBG", time: "07:30", category: "messages" },
];

const students = [
  { id: "1", name: "Claire Nze", university: "Univ. du Rwanda", program: "Master Informatique", status: "active" },
  { id: "2", name: "Paul Obame", university: "Kigali Ind. College", program: "Licence Génie Civil", status: "active" },
];

// ─── Component ─────────────────────────────────────────────
export default function AdminPortal() {
  const navigate = useNavigate();
  const { user, userRole, loading: authLoading, signOut } = useAuth();
  const isAmbassador = userRole === "ambassador";
  const isAdmin = userRole === "admin";
  const hasAccess = isAmbassador || isAdmin;

  const [activeTab, setActiveTab] = useState<PortalTab>("overview");
  const [sosFilter, setSosFilter] = useState("all");
  const [auditFilter, setAuditFilter] = useState("all");
  const [selectedSOS, setSelectedSOS] = useState<typeof sosCases[0] | null>(null);
  const [contactDialog, setContactDialog] = useState<{ open: boolean; target?: string }>({ open: false });
  const [contactMessage, setContactMessage] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  // DB admins
  const [dbAdmins, setDbAdmins] = useState<{ id: string; name: string; email: string; role: string; active: boolean }[]>([]);
  const [adminsLoading, setAdminsLoading] = useState(false);

  const fetchAdmins = async () => {
    setAdminsLoading(true);
    const { data: roles } = await supabase
      .from("user_roles")
      .select("user_id, role")
      .in("role", ["admin", "ambassador"]);
    
    if (roles && roles.length > 0) {
      const userIds = roles.map(r => r.user_id);
      const { data: profiles } = await supabase
        .from("profiles")
        .select("user_id, full_name")
        .in("user_id", userIds);
      
      const adminList = roles.map(r => {
        const profile = profiles?.find(p => p.user_id === r.user_id);
        return {
          id: r.user_id,
          name: profile?.full_name || "Sans nom",
          email: "",
          role: r.role,
          active: true,
        };
      });
      setDbAdmins(adminList);
    } else {
      setDbAdmins([]);
    }
    setAdminsLoading(false);
  };

  useEffect(() => {
    if (hasAccess) fetchAdmins();
  }, [hasAccess]);

  // Register admin form (ambassador only)
  const [registerDialog, setRegisterDialog] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [newAdminName, setNewAdminName] = useState("");
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerError, setRegisterError] = useState("");
  const [registerSuccess, setRegisterSuccess] = useState("");

  // Redirect if not authorized
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/admin-auth");
    }
    if (!authLoading && user && !hasAccess) {
      navigate("/dashboard");
    }
  }, [authLoading, user, hasAccess, navigate]);

  if (authLoading) {
    return (
      <div className="sovereign-dark min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    );
  }

  if (!hasAccess) return null;

  // Tabs: ambassador gets all, admin gets limited
  const allTabs: { id: PortalTab; label: string; icon: any; ambassadorOnly?: boolean; count?: number }[] = [
    { id: "overview", label: "Vue d'ensemble", icon: Activity },
    { id: "sos", label: "Cas SOS", icon: AlertTriangle, count: sosCases.filter(s => s.status === "active").length },
    { id: "documents", label: "Documents", icon: FileText, count: pendingDocuments.filter(d => d.status === "pending").length },
    { id: "checkins", label: "Check-in", icon: ClipboardCheck, count: checkinRecords.filter(c => c.status === "pending").length },
    { id: "contacts", label: "Contacts", icon: MessageSquare },
    { id: "admins", label: "Admins", icon: UserCog, ambassadorOnly: true },
    { id: "audit", label: "Audit", icon: Shield, ambassadorOnly: true },
  ];

  const visibleTabs = allTabs.filter(t => !t.ambassadorOnly || isAmbassador);
  const filteredSOS = sosFilter === "all" ? sosCases : sosCases.filter(s => s.status === sosFilter);
  const filteredLogs = auditFilter === "all" ? auditLogs : auditLogs.filter(l => l.category === auditFilter);

  const handleRegisterAdmin = async () => {
    setRegisterError("");
    setRegisterSuccess("");
    if (!newAdminEmail || !newAdminPassword || !newAdminName) {
      setRegisterError("Tous les champs sont requis.");
      return;
    }
    if (newAdminPassword.length < 6) {
      setRegisterError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    setRegisterLoading(true);

    // Create user via supabase auth
    const { data, error } = await supabase.auth.signUp({
      email: newAdminEmail,
      password: newAdminPassword,
      options: {
        data: { full_name: newAdminName },
        emailRedirectTo: window.location.origin,
      },
    });

    if (error) {
      setRegisterError(error.message);
      setRegisterLoading(false);
      return;
    }

    // Assign admin role
    if (data.user) {
      const { error: roleError } = await supabase.from("user_roles").insert({
        user_id: data.user.id,
        role: "admin" as const,
        granted_by: user?.id,
      });
      if (roleError) {
        setRegisterError("Compte créé mais erreur lors de l'attribution du rôle: " + roleError.message);
      } else {
        setRegisterSuccess(`Admin "${newAdminName}" créé avec succès ! Un email de confirmation a été envoyé.`);
        setNewAdminEmail("");
        setNewAdminPassword("");
        setNewAdminName("");
        fetchAdmins(); // Refresh admin list
      }
    }
    setRegisterLoading(false);
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="sovereign-dark min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center gap-4 p-4 border-b border-gold/30 bg-navy-deep/95 backdrop-blur-sm">
        <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 flex items-center gap-3">
          <GabonLogo size="sm" showText={false} />
          <div>
            <h1 className="text-lg font-serif font-bold text-foreground">
              {isAmbassador ? "Son Excellence" : (user?.user_metadata?.full_name || "Administration")}
            </h1>
            <p className="text-xs text-jaune">
              {isAmbassador ? "Ambassade du Gabon - Kigali" : "Gabon ID - Panel Admin"}
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="border-gold/30 text-muted-foreground" onClick={handleLogout}>
          <LogOut className="w-4 h-4" />
        </Button>
      </header>

      {/* Tabs */}
      <div className="flex gap-1 p-2 overflow-x-auto border-b border-border">
        {visibleTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors relative ${
              activeTab === tab.id
                ? "bg-jaune/20 text-jaune"
                : "text-muted-foreground hover:bg-muted/30"
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
            {tab.count && tab.count > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="p-4 space-y-6 pb-24">
        {/* ═══════ OVERVIEW TAB ═══════ */}
        {activeTab === "overview" && (
          <>
            <section className="grid grid-cols-2 gap-3">
              {stats.map((stat, index) => (
                <div key={index} className="p-4 rounded-xl glass-card border border-gold/20 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-center gap-2 mb-2">
                    <stat.icon className={`w-5 h-5 ${stat.color === "jaune" ? "text-jaune" : stat.color === "emerald" ? "text-emerald" : "text-destructive"}`} />
                    <span className="text-xs text-muted-foreground">{stat.label}</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
              ))}
            </section>

            {/* Quick SOS */}
            <section className="space-y-3">
              <h3 className="font-serif font-semibold text-destructive flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />Alertes SOS Actives
              </h3>
              {sosCases.filter(s => s.status === "active").map((alert) => (
                <div key={alert.id} className="p-4 rounded-xl glass-card border border-destructive/30">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center border-2 border-destructive">
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{alert.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{alert.location} • {alert.time}</p>
                    </div>
                    <Button variant="sos" size="sm"><Activity className="w-3 h-3" />Traiter</Button>
                  </div>
                </div>
              ))}
            </section>

            {/* Live Location Map - SOS & Boursiers */}
            <section className="p-4 rounded-xl glass-card border border-gold/20 space-y-3">
              <h3 className="font-serif font-semibold text-foreground flex items-center gap-2">
                <MapPin className="w-5 h-5 text-jaune" />Localisation en Direct
              </h3>
              <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gold/10 bg-navy-medium/50">
                {/* Map placeholder with pins */}
                <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/29.87,-1.95,11,0/600x300?access_token=placeholder')] bg-cover bg-center opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <MapPin className="w-8 h-8 text-jaune mx-auto animate-pulse" />
                    <p className="text-xs text-muted-foreground">Kigali, Rwanda</p>
                  </div>
                </div>
                {/* SOS pins */}
                {sosCases.filter(s => s.status === "active").map((sos, i) => (
                  <div key={sos.id} className="absolute" style={{ top: `${30 + i * 25}%`, left: `${35 + i * 20}%` }}>
                    <div className="relative">
                      <div className="w-4 h-4 rounded-full bg-destructive border-2 border-destructive-foreground animate-pulse" />
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] text-destructive font-bold whitespace-nowrap bg-background/80 px-1 rounded">{sos.name}</span>
                    </div>
                  </div>
                ))}
                {/* Student pins */}
                {students.map((student, i) => (
                  <div key={student.id} className="absolute" style={{ top: `${50 + i * 15}%`, left: `${55 + i * 15}%` }}>
                    <div className="relative">
                      <div className="w-3 h-3 rounded-full bg-emerald border-2 border-emerald-foreground" />
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] text-emerald font-medium whitespace-nowrap bg-background/80 px-1 rounded">{student.name}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-destructive" />SOS Actifs</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald" />Boursiers</span>
              </div>
            </section>

            {/* Financial Statistics */}
            {isAmbassador && (
              <section className="space-y-3">
                <h3 className="font-serif font-semibold text-foreground flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-jaune" />Rentrées d'Argent
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl glass-card border border-emerald/20">
                    <p className="text-xs text-muted-foreground">Ce mois</p>
                    <p className="text-xl font-bold text-emerald">2,450,000 XAF</p>
                    <p className="text-[10px] text-emerald/70">+12% vs mois dernier</p>
                  </div>
                  <div className="p-4 rounded-xl glass-card border border-jaune/20">
                    <p className="text-xs text-muted-foreground">Ce trimestre</p>
                    <p className="text-xl font-bold text-jaune">7,320,000 XAF</p>
                    <p className="text-[10px] text-jaune/70">Frais consulaires</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-3 rounded-lg glass-surface border border-gold/10 text-center">
                    <p className="text-lg font-bold text-foreground">127</p>
                    <p className="text-[10px] text-muted-foreground">Passeports</p>
                  </div>
                  <div className="p-3 rounded-lg glass-surface border border-gold/10 text-center">
                    <p className="text-lg font-bold text-foreground">84</p>
                    <p className="text-[10px] text-muted-foreground">Visas</p>
                  </div>
                  <div className="p-3 rounded-lg glass-surface border border-gold/10 text-center">
                    <p className="text-lg font-bold text-foreground">43</p>
                    <p className="text-[10px] text-muted-foreground">Certificats</p>
                  </div>
                </div>
              </section>
            )}

            {/* Broadcast (ambassador only) */}
            {isAmbassador && (
              <section className="p-4 rounded-xl glass-card border border-gold/20 space-y-3">
                <h3 className="font-serif font-semibold text-foreground flex items-center gap-2">
                  <Bell className="w-5 h-5 text-jaune" />Diffuser un message
                </h3>
                <Textarea value={alertMessage} onChange={(e) => setAlertMessage(e.target.value)} placeholder="Rédigez votre message..." className="glass-surface border-gold/30" />
                <Button variant="sovereign" className="w-full" onClick={() => setAlertMessage("")}>
                  <Send className="w-4 h-4" />Envoyer à tous les citoyens
                </Button>
              </section>
            )}
          </>
        )}

        {/* ═══════ SOS TAB ═══════ */}
        {activeTab === "sos" && (
          <>
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-semibold text-foreground">Gestion des Cas SOS</h3>
              <Select value={sosFilter} onValueChange={setSosFilter}>
                <SelectTrigger className="w-32 h-8 text-xs glass-surface border-gold/30">
                  <Filter className="w-3 h-3 mr-1" /><SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-card border-gold/30">
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="active">Actifs</SelectItem>
                  <SelectItem value="responding">En cours</SelectItem>
                  <SelectItem value="resolved">Résolus</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              {filteredSOS.map((sos) => (
                <div key={sos.id} className={`p-4 rounded-xl glass-card border ${
                  sos.status === "active" ? "border-destructive/30" :
                  sos.status === "responding" ? "border-jaune/30" : "border-emerald/30"
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      sos.status === "active" ? "bg-destructive/20" :
                      sos.status === "responding" ? "bg-jaune/20" : "bg-emerald/20"
                    }`}>
                      {sos.status === "resolved" ? <CheckCircle2 className="w-5 h-5 text-emerald" /> : <AlertTriangle className={`w-5 h-5 ${sos.status === "active" ? "text-destructive" : "text-jaune"}`} />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{sos.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{sos.location} • {sos.time}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      sos.status === "active" ? "bg-destructive/20 text-destructive" :
                      sos.status === "responding" ? "bg-jaune/20 text-jaune" : "bg-emerald/20 text-emerald"
                    }`}>
                      {sos.status === "active" ? "Actif" : sos.status === "responding" ? "En cours" : "Résolu"}
                    </span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    {sos.status !== "resolved" && (
                      <Button variant="sos" size="sm" className="flex-1"><Activity className="w-3 h-3" />Traiter</Button>
                    )}
                    <Button variant="outline" size="sm" className="border-gold/30" onClick={() => setSelectedSOS(sos)}>
                      <Eye className="w-3 h-3" />Profil
                    </Button>
                    <Button variant="outline" size="sm" className="border-gold/30" onClick={() => setContactDialog({ open: true, target: sos.name })}>
                      <MessageSquare className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ═══════ DOCUMENTS TAB ═══════ */}
        {activeTab === "documents" && (
          <>
            <h3 className="font-serif font-semibold text-foreground flex items-center gap-2">
              <FileText className="w-5 h-5 text-jaune" />
              {isAmbassador ? "Documents en attente de signature" : "Documents à signaler à l'Ambassadeur"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {isAmbassador
                ? "Vérifiez, téléchargez et signez les documents."
                : "Vérifiez les documents et signalez-les à l'Ambassadeur pour authentification."}
            </p>
            <div className="space-y-2">
              {pendingDocuments.map((doc) => (
                <div key={doc.id} className="p-4 rounded-xl glass-card border border-gold/20">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium text-foreground">{doc.title}</p>
                      <p className="text-xs text-muted-foreground">{doc.citizen} • {doc.date}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {doc.priority === "urgent" && (
                        <span className="px-2 py-0.5 rounded-full bg-destructive/20 text-destructive text-xs">Urgent</span>
                      )}
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        doc.status === "flagged" ? "bg-jaune/20 text-jaune" : "bg-muted text-muted-foreground"
                      }`}>
                        {doc.status === "flagged" ? "Signalé" : "En attente"}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button variant="outline" size="sm" className="flex-1 border-gold/30">
                      <Eye className="w-3 h-3" />Vérifier
                    </Button>
                    {isAmbassador ? (
                      <>
                        <Button variant="outline" size="sm" className="border-gold/30"><Download className="w-3 h-3" /></Button>
                        <Button variant="sovereign" size="sm" className="flex-1"><PenTool className="w-3 h-3" />Signer</Button>
                      </>
                    ) : (
                      doc.status !== "flagged" && (
                        <Button variant="sovereign" size="sm" className="flex-1"><Flag className="w-3 h-3" />Signaler à l'Ambassadeur</Button>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ═══════ CHECKINS TAB ═══════ */}
        {activeTab === "checkins" && (
          <>
            <h3 className="font-serif font-semibold text-foreground flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-jaune" />Check-in Semestriel
            </h3>
            <p className="text-sm text-muted-foreground">
              Validez ou signalez les check-ins soumis par les citoyens.
            </p>
            <div className="space-y-2">
              {checkinRecords.map((record) => (
                <div key={record.id} className={`p-4 rounded-xl glass-card border ${
                  record.status === "validated" ? "border-emerald/20" :
                  record.status === "flagged" ? "border-destructive/20" : "border-gold/20"
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium text-foreground">{record.name}</p>
                      <p className="text-xs text-muted-foreground">{record.semester} • {record.location} • {record.date}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      record.status === "validated" ? "bg-emerald/20 text-emerald" :
                      record.status === "flagged" ? "bg-destructive/20 text-destructive" : "bg-jaune/20 text-jaune"
                    }`}>
                      {record.status === "validated" ? "Validé" : record.status === "flagged" ? "Signalé" : "En attente"}
                    </span>
                  </div>
                  {record.status === "pending" && (
                    <div className="flex gap-2 mt-3">
                      <Button variant="emerald" size="sm" className="flex-1"><CheckCircle2 className="w-3 h-3" />Valider</Button>
                      <Button variant="outline" size="sm" className="border-destructive/30 text-destructive"><XCircle className="w-3 h-3" />Signaler</Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* ═══════ CONTACTS TAB ═══════ */}
        {activeTab === "contacts" && (
          <section className="space-y-4">
            <div>
              <h3 className="font-serif font-semibold text-foreground flex items-center gap-2 mb-3">
                <GraduationCap className="w-5 h-5 text-emerald" />Étudiants Boursiers
              </h3>
              <div className="space-y-2">
                {students.map((student) => (
                  <div key={student.id} className="p-4 rounded-xl glass-card border border-emerald/20 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald/20 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-emerald" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{student.name}</p>
                      <p className="text-xs text-muted-foreground">{student.university} - {student.program}</p>
                    </div>
                    <Button variant="outline" size="sm" className="border-emerald/30 text-emerald" onClick={() => setContactDialog({ open: true, target: student.name })}>
                      <MessageSquare className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif font-semibold text-foreground flex items-center gap-2 mb-3">
                <UserCog className="w-5 h-5 text-jaune" />Contacter un Admin
              </h3>
              <div className="space-y-2">
                {dbAdmins.filter(a => a.role === "admin").map((admin) => (
                  <div key={admin.id} className="p-3 rounded-xl glass-card border border-gold/20 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-jaune/20 flex items-center justify-center">
                      <UserCog className="w-4 h-4 text-jaune" />
                    </div>
                    <p className="flex-1 text-sm font-medium text-foreground">{admin.name}</p>
                    <Button variant="outline" size="sm" className="border-gold/30" onClick={() => setContactDialog({ open: true, target: admin.name })}>
                      <MessageSquare className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════ ADMINS TAB (Ambassador only) ═══════ */}
        {activeTab === "admins" && isAmbassador && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-semibold text-foreground">Gestion des Administrateurs</h3>
              <Button variant="sovereign" size="sm" onClick={() => setRegisterDialog(true)}>
                <UserPlus className="w-3 h-3" />Inscrire un Admin
              </Button>
            </div>
            <div className="space-y-2">
              {dbAdmins.map((admin) => (
                <div key={admin.id} className="p-4 rounded-xl glass-card border border-gold/20 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-jaune/20 flex items-center justify-center">
                    <UserCog className="w-5 h-5 text-jaune" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{admin.name}</p>
                    <p className="text-xs text-muted-foreground">{admin.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      admin.role === "admin" ? "bg-emerald/20 text-emerald" : "bg-muted text-muted-foreground"
                    }`}>
                      {admin.role}
                    </span>
                    {admin.role === "admin" ? (
                      <Button variant="outline" size="sm" className="border-destructive/30 text-destructive text-xs">
                        <UserMinus className="w-3 h-3" />Retirer
                      </Button>
                    ) : (
                      <Button variant="outline" size="sm" className="border-emerald/30 text-emerald text-xs">
                        <UserPlus className="w-3 h-3" />Promouvoir
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ═══════ AUDIT TAB (Ambassador only) ═══════ */}
        {activeTab === "audit" && isAmbassador && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-semibold text-foreground flex items-center gap-2">
                <Shield className="w-5 h-5 text-gold" />Journal des Audits
              </h3>
              <Select value={auditFilter} onValueChange={setAuditFilter}>
                <SelectTrigger className="w-36 h-8 text-xs glass-surface border-gold/30">
                  <Filter className="w-3 h-3 mr-1" /><SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-card border-gold/30">
                  <SelectItem value="all">Tout</SelectItem>
                  <SelectItem value="documents">Documents</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="sos">SOS</SelectItem>
                  <SelectItem value="checkin">Check-in</SelectItem>
                  <SelectItem value="messages">Messages</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              {filteredLogs.map((log, index) => (
                <div key={index} className="p-3 rounded-lg glass-surface border border-gold/10">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{log.action}</p>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />{log.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <span>Par: <span className="text-jaune">{log.user}</span></span>
                    <span>•</span>
                    <span>Sur: {log.target}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="state-footer">Propriété de l'État Gabonais - Sécurisé par INOV E-TECH</div>

      {/* ═══════ DIALOGS ═══════ */}

      {/* SOS Profile Dialog */}
      <Dialog open={!!selectedSOS} onOpenChange={() => setSelectedSOS(null)}>
        <DialogContent className="glass-card border-destructive/30">
          <DialogHeader>
            <DialogTitle className="font-serif flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />Profil Citoyen en Danger
            </DialogTitle>
          </DialogHeader>
          {selectedSOS && (
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-lg font-bold text-foreground">{selectedSOS.name}</p>
                <p className="text-sm text-muted-foreground">{selectedSOS.location}</p>
                {selectedSOS.isStudent && (
                  <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-emerald/20 text-emerald text-xs">
                    <GraduationCap className="w-3 h-3" />Étudiant boursier
                  </span>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-3 rounded-lg glass-surface border border-destructive/20">
                  <Heart className="w-4 h-4 text-destructive" />
                  <span className="text-sm text-muted-foreground">Sang:</span>
                  <span className="font-bold text-foreground">{selectedSOS.bloodType}</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg glass-surface border border-gold/20">
                  <Phone className="w-4 h-4 text-jaune" />
                  <span className="font-medium text-foreground">{selectedSOS.phone}</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg glass-surface border border-emerald/20">
                  <Users className="w-4 h-4 text-emerald" />
                  <span className="font-medium text-foreground">{selectedSOS.emergency}</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg glass-surface border border-gold/20">
                  <MapPin className="w-4 h-4 text-jaune" />
                  <span className="font-mono text-sm text-foreground">{selectedSOS.lat}, {selectedSOS.lng}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="sos" className="flex-1"><Phone className="w-4 h-4" />Appeler</Button>
                <Button variant="sovereign" className="flex-1" onClick={() => { setSelectedSOS(null); setContactDialog({ open: true, target: selectedSOS.name }); }}>
                  <MessageSquare className="w-4 h-4" />Message
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Contact Dialog */}
      <Dialog open={contactDialog.open} onOpenChange={(open) => setContactDialog({ open })}>
        <DialogContent className="glass-card border-gold/30">
          <DialogHeader>
            <DialogTitle className="font-serif flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-jaune" />Contacter {contactDialog.target}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea value={contactMessage} onChange={(e) => setContactMessage(e.target.value)} placeholder="Écrivez votre message..." className="glass-surface border-gold/30 min-h-24" />
            <Button variant="sovereign" className="w-full" onClick={() => { setContactMessage(""); setContactDialog({ open: false }); }}>
              <Send className="w-4 h-4" />Envoyer
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Register Admin Dialog (Ambassador only) */}
      <Dialog open={registerDialog} onOpenChange={setRegisterDialog}>
        <DialogContent className="glass-card border-gold/30">
          <DialogHeader>
            <DialogTitle className="font-serif flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-jaune" />Inscrire un Administrateur
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Créez un compte administrateur. Seul l'Ambassadeur peut effectuer cette action.
            </p>
            <div className="space-y-3">
              <Input
                placeholder="Nom complet"
                value={newAdminName}
                onChange={(e) => setNewAdminName(e.target.value)}
                className="glass-surface border-gold/30"
              />
              <Input
                type="email"
                placeholder="Adresse email officielle"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                className="glass-surface border-gold/30"
              />
              <Input
                type="password"
                placeholder="Mot de passe (6 caractères min.)"
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                className="glass-surface border-gold/30"
              />
            </div>
            {registerError && (
              <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg">{registerError}</p>
            )}
            {registerSuccess && (
              <p className="text-sm text-emerald bg-emerald/10 p-3 rounded-lg">{registerSuccess}</p>
            )}
            <Button variant="sovereign" className="w-full" onClick={handleRegisterAdmin} disabled={registerLoading}>
              {registerLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><UserPlus className="w-4 h-4" />Créer le compte Admin</>}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
