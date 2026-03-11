import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GabonLogo } from "@/components/GabonLogo";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  GraduationCap,
  CreditCard,
  FileCheck,
  Globe2,
  Users,
  Newspaper,
  BookOpen,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Shield,
  Handshake,
  Building2,
} from "lucide-react";
import { PunuMaskIcon, KotaReliquaryIcon, IntoreShieldIcon, WisdomSpearIcon } from "@/components/icons";

const navItems = [
  { label: "L'Ambassade", href: "#ambassade" },
  { label: "Coopération", href: "#cooperation" },
  { label: "Actualités", href: "#actualites" },
  { label: "Espace Étudiants", href: "#etudiants" },
];

const services = [
  {
    icon: GraduationCap,
    title: "Demande de Bourse",
    description: "Accédez aux programmes de bourses d'études pour les étudiants gabonais au Rwanda.",
    color: "emerald",
  },
  {
    icon: CreditCard,
    title: "Carte Consulaire",
    description: "Demandez ou renouvelez votre carte consulaire biométrique sécurisée.",
    color: "gold",
  },
  {
    icon: FileCheck,
    title: "Certification de Diplôme",
    description: "Faites certifier vos diplômes par la blockchain de l'Ambassade.",
    color: "jaune",
  },
];

const newsItems = [
  {
    date: "08 Mars 2026",
    title: "Journée de la Femme Gabonaise au Rwanda",
    excerpt: "L'Ambassade organise une célébration spéciale en l'honneur des femmes de la diaspora.",
    tag: "Événement",
  },
  {
    date: "25 Fév. 2026",
    title: "Nouveau programme de bourses CAMES 2026",
    excerpt: "Le Ministère de l'Éducation annonce 50 nouvelles bourses pour le Rwanda.",
    tag: "Éducation",
  },
  {
    date: "15 Fév. 2026",
    title: "Coopération Gabon-Rwanda : Signature d'un MoU",
    excerpt: "Accord bilatéral sur la transformation digitale et l'identité numérique.",
    tag: "Diplomatie",
  },
];

const cooperationAreas = [
  { icon: Shield, title: "Sécurité & Défense", desc: "Coopération militaire et formation conjointe" },
  { icon: Globe2, title: "Numérique & Innovation", desc: "Transformation digitale et smart cities" },
  { icon: GraduationCap, title: "Éducation Supérieure", desc: "Échanges universitaires et recherche" },
  { icon: Handshake, title: "Commerce & Investissement", desc: "Facilitation des échanges économiques" },
];

export default function PortailPage() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* ─── HEADER ─── */}
      <header className="sticky top-0 z-50 glass border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left: Logo compact */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold via-jaune to-gold-dark flex items-center justify-center shadow-md">
                <PunuMaskIcon className="w-6 h-6 text-primary" strokeWidth={2} />
              </div>
              <div className="hidden sm:block">
                <p className="font-serif font-bold text-sm text-foreground tracking-wide">AMBASSADE DU GABON</p>
                <p className="text-[10px] text-muted-foreground tracking-widest uppercase">République du Rwanda</p>
              </div>
            </div>

            {/* Center: Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right: CTA */}
            <div className="flex items-center gap-2">
              <Button
                variant="sovereign"
                size="sm"
                onClick={() => navigate("/gabon-id")}
                className="gap-1.5"
              >
                <span className="hidden sm:inline">Espace Gabon ID</span>
                <span className="sm:hidden">Gabon ID</span>
                <ArrowRight className="w-4 h-4" />
              </Button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 text-muted-foreground hover:text-foreground"
              >
                <ChevronDown className={`w-5 h-5 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
              </button>
            </div>
          </div>

          {/* Mobile nav */}
          {menuOpen && (
            <div className="md:hidden pb-4 border-t border-border/50 pt-2 animate-fade-in">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className="block w-full text-left px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 rounded-lg"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden imigongo-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute inset-0 blockchain-mesh" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-medium text-gold">
                <Globe2 className="w-3.5 h-3.5" />
                Représentation Diplomatique Officielle
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight text-foreground">
                Ambassade de la
                <span className="block text-gold-gradient">République Gabonaise</span>
                <span className="text-lg sm:text-xl font-sans font-normal text-muted-foreground mt-2 block">
                  auprès de la République du Rwanda
                </span>
              </h1>

              <p className="text-muted-foreground leading-relaxed max-w-lg">
                Au carrefour de l'Afrique Centrale et de l'Est, l'Ambassade du Gabon à Kigali œuvre pour le
                renforcement des liens fraternels, la protection de ses ressortissants et la modernisation
                des services consulaires grâce à la plateforme <strong className="text-foreground">Gabon ID</strong>.
              </p>

              <div className="flex flex-wrap gap-3">
                <Button variant="sovereign" size="lg" onClick={() => navigate("/gabon-id")} className="gap-2">
                  Accéder à mon Espace Gabon ID
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => scrollTo("#services")} className="gap-2">
                  Nos Services
                </Button>
              </div>

              {/* Trust badges */}
              <div className="flex items-center gap-6 pt-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-emerald" />
                  Sécurisé Blockchain
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-gold" />
                  450+ Citoyens Enrôlés
                </div>
              </div>
            </div>

            {/* Right: Visual */}
            <div className="hidden md:flex justify-center">
              <div className="relative">
                {/* Decorative rings */}
                <div className="absolute inset-0 -m-8 rounded-full border border-gold/10 animate-pulse" />
                <div className="absolute inset-0 -m-16 rounded-full border border-emerald/5" />

                {/* Flags composition */}
                <div className="relative w-72 h-72 rounded-3xl glass-card p-8 flex flex-col items-center justify-center gap-6 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-emerald/5" />

                  {/* Gabon flag */}
                  <div className="relative z-10 w-48 h-12 rounded-lg overflow-hidden shadow-lg">
                    <div className="h-1/3 bg-[hsl(163,100%,30%)]" />
                    <div className="h-1/3 bg-[hsl(49,97%,54%)]" />
                    <div className="h-1/3 bg-[hsl(220,100%,20%)]" />
                  </div>

                  {/* Handshake icon */}
                  <div className="relative z-10 w-14 h-14 rounded-full bg-gold/20 flex items-center justify-center">
                    <Handshake className="w-7 h-7 text-gold" />
                  </div>

                  {/* Rwanda flag */}
                  <div className="relative z-10 w-48 h-12 rounded-lg overflow-hidden shadow-lg">
                    <div className="h-1/2 bg-[hsl(210,100%,40%)]" />
                    <div className="h-1/4 bg-[hsl(49,97%,54%)]" />
                    <div className="h-1/4 bg-[hsl(140,60%,40%)]" />
                    {/* Sun symbol */}
                    <div className="absolute top-1 right-3 w-4 h-4 rounded-full bg-[hsl(49,97%,54%)]" />
                  </div>

                  <p className="relative z-10 text-xs font-serif text-gold/80 tracking-widest">FRATERNITÉ</p>
                </div>

                {/* Cultural icons floating */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl glass-card flex items-center justify-center animate-float">
                  <KotaReliquaryIcon className="w-6 h-6 text-gold" strokeWidth={1.5} />
                </div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 rounded-xl glass-card flex items-center justify-center animate-float" style={{ animationDelay: "1s" }}>
                  <IntoreShieldIcon className="w-6 h-6 text-emerald" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES RAPIDES ─── */}
      <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <p className="text-sm font-medium text-gold tracking-widest uppercase">Services Consulaires</p>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              Services Rapides
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Accédez à l'ensemble des services consulaires de manière sécurisée et dématérialisée.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div
                key={service.title}
                className="group relative glass-card rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
                onClick={() => navigate("/gabon-id")}
              >
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r from-gold via-jaune to-emerald opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                  service.color === "emerald" ? "bg-emerald/10" :
                  service.color === "gold" ? "bg-gold/10" : "bg-jaune/10"
                }`}>
                  <service.icon className={`w-7 h-7 ${
                    service.color === "emerald" ? "text-emerald" :
                    service.color === "gold" ? "text-gold" : "text-jaune"
                  }`} />
                </div>

                <h3 className="font-serif font-bold text-lg text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>

                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                  En savoir plus <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── L'AMBASSADE ─── */}
      <section id="ambassade" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <p className="text-sm font-medium text-gold tracking-widest uppercase">L'Ambassade</p>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                Une Représentation au Service de la Nation
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                L'Ambassade de la République Gabonaise à Kigali assure la représentation diplomatique
                du Gabon au Rwanda et la protection de ses ressortissants. Elle œuvre au renforcement
                de la coopération bilatérale dans les domaines économique, culturel et académique.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Adresse</p>
                    <p className="text-sm text-muted-foreground">KG 7 Ave, Kigali, Rwanda</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Téléphone</p>
                    <p className="text-sm text-muted-foreground">+250 788 XXX XXX</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Email</p>
                    <p className="text-sm text-muted-foreground">ambassade.gabon@gov.ga</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Horaires */}
            <div className="glass-card rounded-2xl p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-5 h-5 text-gold" />
                <h3 className="font-serif font-bold text-foreground">Horaires de Service</h3>
              </div>
              {[
                { day: "Lundi - Vendredi", hours: "08h00 - 16h00" },
                { day: "Samedi", hours: "09h00 - 12h00 (sur rendez-vous)" },
                { day: "Dimanche & Jours Fériés", hours: "Fermé" },
              ].map((item) => (
                <div key={item.day} className="flex justify-between items-center py-3 border-b border-border/50 last:border-0">
                  <span className="text-sm text-foreground">{item.day}</span>
                  <span className="text-sm font-medium text-gold">{item.hours}</span>
                </div>
              ))}
              <p className="text-xs text-muted-foreground pt-2">
                ⚠️ En cas d'urgence consulaire en dehors des heures, utilisez le bouton SOS de votre espace Gabon ID.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── COOPÉRATION ─── */}
      <section id="cooperation" className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <p className="text-sm font-medium text-emerald tracking-widest uppercase">Coopération Bilatérale</p>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              Gabon – Rwanda : Axes de Coopération
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cooperationAreas.map((area, i) => (
              <div
                key={area.title}
                className="glass-card rounded-2xl p-6 text-center space-y-3 hover:shadow-md transition-all animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <area.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-sm text-foreground">{area.title}</h3>
                <p className="text-xs text-muted-foreground">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ACTUALITÉS ─── */}
      <section id="actualites" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <p className="text-sm font-medium text-gold tracking-widest uppercase">Actualités</p>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              Dernières Nouvelles
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {newsItems.map((item, i) => (
              <article
                key={i}
                className="glass-card rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Color bar top */}
                <div className={`h-1 ${
                  item.tag === "Événement" ? "bg-jaune" :
                  item.tag === "Éducation" ? "bg-emerald" : "bg-gold"
                }`} />

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{item.date}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      item.tag === "Événement" ? "bg-jaune/10 text-jaune" :
                      item.tag === "Éducation" ? "bg-emerald/10 text-emerald" : "bg-gold/10 text-gold"
                    }`}>
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-foreground leading-snug">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ESPACE ÉTUDIANTS CTA ─── */}
      <section id="etudiants" className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative glass-card rounded-3xl p-8 md:p-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-emerald/10" />
            <div className="absolute inset-0 imigongo-pattern opacity-30" />

            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-jaune/10 text-jaune text-xs font-medium">
                  <BookOpen className="w-3.5 h-3.5" />
                  Étudiants Gabonais au Rwanda
                </div>

                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                  Votre Identité Numérique Souveraine
                </h2>

                <p className="text-muted-foreground leading-relaxed">
                  Avec <strong className="text-foreground">Gabon ID</strong>, sécurisez vos documents académiques,
                  effectuez votre recensement semestriel et accédez aux services consulaires depuis votre smartphone.
                  Votre identité, protégée par la blockchain.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Button variant="sovereign" size="lg" onClick={() => navigate("/gabon-id")} className="gap-2">
                    Accéder à mon Espace Gabon ID
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="hidden md:flex justify-center">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: KotaReliquaryIcon, label: "Coffre-fort Numérique", sub: "Documents certifiés" },
                    { icon: IntoreShieldIcon, label: "Recensement", sub: "Check-in semestriel" },
                    { icon: PunuMaskIcon, label: "Identité Biométrique", sub: "Reconnaissance faciale" },
                    { icon: WisdomSpearIcon, label: "Bourses & Aides", sub: "Programmes d'études" },
                  ].map((feat, i) => (
                    <div key={i} className="glass-card rounded-xl p-4 text-center space-y-2 hover:bg-gold/5 transition-colors">
                      <div className="w-10 h-10 mx-auto rounded-lg bg-gold/10 flex items-center justify-center">
                        <feat.icon className="w-5 h-5 text-gold" strokeWidth={1.5} />
                      </div>
                      <p className="text-xs font-bold text-foreground">{feat.label}</p>
                      <p className="text-[10px] text-muted-foreground">{feat.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-border/50 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                  <PunuMaskIcon className="w-4 h-4 text-primary" strokeWidth={2} />
                </div>
                <span className="font-serif font-bold text-sm text-foreground">GABON ID</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Plateforme souveraine de gestion de l'identité numérique des citoyens gabonais à l'étranger.
              </p>
            </div>

            {/* Liens rapides */}
            <div>
              <h4 className="font-serif font-bold text-sm text-foreground mb-3">Navigation</h4>
              <div className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollTo(item.href)}
                    className="block text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-serif font-bold text-sm text-foreground mb-3">Contact</h4>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>KG 7 Ave, Kigali, Rwanda</p>
                <p>+250 788 XXX XXX</p>
                <p>ambassade.gabon@gov.ga</p>
              </div>
            </div>

            {/* Urgence */}
            <div>
              <h4 className="font-serif font-bold text-sm text-foreground mb-3">Urgence Consulaire</h4>
              <p className="text-xs text-muted-foreground mb-3">
                En cas d'urgence, accédez à votre espace Gabon ID et activez le bouton SOS.
              </p>
              <Button variant="sovereign" size="sm" onClick={() => navigate("/gabon-id")} className="gap-1">
                Espace Gabon ID <ArrowRight className="w-3 h-3" />
              </Button>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-border/50 text-center space-y-2">
            <div className="flex items-center justify-center gap-2 text-gold/40">
              <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-gold/30" />
              <PunuMaskIcon className="w-4 h-4 text-gold/30" strokeWidth={1} />
              <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-gold/30" />
            </div>
            <p className="text-xs text-muted-foreground">
              © 2026 République Gabonaise • Ministère des Affaires Étrangères
            </p>
            <p className="text-[10px] text-gold/40">
              Propriété de l'État Gabonais - Sécurisé par INOV E-TECH
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
