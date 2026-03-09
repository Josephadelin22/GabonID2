import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Shield,
  FileText,
  Users,
  CalendarCheck,
  Lock,
  Globe,
  CheckCircle,
  ArrowRight,
  Fingerprint,
  Building2,
  BarChart3,
  MonitorSmartphone,
  Eye,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Landmark,
  BadgeCheck,
  Server,
  UserCheck,
  ScrollText,
  Handshake,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Passport Services",
    desc: "Information and digital requests related to passport renewal or issuance.",
  },
  {
    icon: Users,
    title: "Consular Registration",
    desc: "Register with the embassy to receive support and updates.",
  },
  {
    icon: ScrollText,
    title: "Civil Status Documents",
    desc: "Request birth certificates, marriage records or official documents.",
  },
  {
    icon: Fingerprint,
    title: "Identity Verification",
    desc: "Secure digital verification for administrative procedures.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Booking",
    desc: "Book meetings or administrative appointments online.",
  },
  {
    icon: Mail,
    title: "Administrative Requests",
    desc: "Submit and track administrative requests digitally.",
  },
];

const howItWorks = [
  {
    step: "01",
    icon: MonitorSmartphone,
    title: "Access Online Services",
    desc: "Citizens connect to the portal from anywhere in the world to access consular services.",
  },
  {
    step: "02",
    icon: UserCheck,
    title: "Secure Identity Verification",
    desc: "Identity is verified through a secure digital identity infrastructure ensuring data integrity.",
  },
  {
    step: "03",
    icon: FileText,
    title: "Digital Processing",
    desc: "Administrative requests are processed digitally, reducing wait times and paperwork.",
  },
  {
    step: "04",
    icon: BadgeCheck,
    title: "Administrative Validation",
    desc: "Embassies validate and approve requests through a centralized management dashboard.",
  },
];

const securityFeatures = [
  { icon: Fingerprint, label: "Secure Identity Verification" },
  { icon: Lock, label: "Encrypted Communications" },
  { icon: Shield, label: "Protected Personal Data" },
  { icon: Server, label: "Centralized Identity Management" },
  { icon: CheckCircle, label: "Administrative Validation" },
];

const adminBenefits = [
  "Centralized request management",
  "Digital citizen records",
  "Administrative dashboards",
  "Faster processing of requests",
  "Modern digital infrastructure",
  "Real-time status tracking",
];

export default function EmbassyPortal() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Landmark className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="font-serif text-sm font-semibold text-foreground tracking-wide">
                RÉPUBLIQUE GABONAISE
              </span>
              <p className="text-[10px] text-muted-foreground leading-none">
                Services Consulaires Numériques
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#services" className="hover:text-foreground transition-colors">Services</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#security" className="hover:text-foreground transition-colors">Security</a>
            <a href="#demo" className="hover:text-foreground transition-colors">Demonstration</a>
          </div>
          <Button
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
            onClick={() => navigate("/auth")}
          >
            Citizen Portal
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Subtle geometric background */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(45deg, transparent 48%, currentColor 48%, currentColor 52%, transparent 52%), linear-gradient(-45deg, transparent 48%, currentColor 48%, currentColor 52%, transparent 52%)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-muted/50 text-xs text-muted-foreground mb-6">
              <Globe className="w-3.5 h-3.5" />
              Official Digital Platform
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight mb-6">
              Digital Consular{" "}
              <span className="text-primary">Services Portal</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
              A modern digital platform designed to simplify administrative
              services for citizens abroad. Access passport services, consular
              registration, and official documents from anywhere.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-lg"
                onClick={() => navigate("/auth")}
              >
                Access Citizen Portal
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-muted font-medium"
                onClick={() => {
                  document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore Digital Services
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-muted font-medium"
                onClick={() => {
                  document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <CalendarCheck className="w-4 h-4" />
                Book an Appointment
              </Button>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "24/7", label: "Online Availability" },
              { value: "100%", label: "Digital Processing" },
              { value: "Secure", label: "Identity Verification" },
              { value: "Global", label: "Access Worldwide" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4 rounded-xl border border-border/50 bg-card/50">
                <p className="text-2xl font-serif font-bold text-primary">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-3">
              Consular Services
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Available Digital Services
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Access a full range of consular and administrative services
              through our secure digital platform.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="group p-6 rounded-2xl border border-border/60 bg-card hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif font-semibold text-foreground text-lg mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
                <button className="mt-4 flex items-center gap-1 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-3">
              How It Works
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Simplified Digital Administration
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our platform streamlines consular processes through secure digital
              identity infrastructure.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, i) => (
              <div key={item.step} className="relative">
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[calc(50%+32px)] w-[calc(100%-64px)] h-px bg-border" />
                )}
                <div className="text-center">
                  <div className="relative inline-flex">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                      <item.icon className="w-7 h-7 text-primary" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-serif font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 font-semibold mb-3">
                Digital Security
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                Security & Trust
              </h2>
              <p className="text-primary-foreground/70 leading-relaxed mb-8">
                Our digital infrastructure is built on the highest standards of
                data security and identity protection, ensuring that every
                citizen's information is handled with institutional-grade
                reliability.
              </p>
              <div className="space-y-4">
                {securityFeatures.map((feature) => (
                  <div
                    key={feature.label}
                    className="flex items-center gap-4 p-3 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-primary-foreground/80" />
                    </div>
                    <span className="text-sm font-medium">{feature.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <div className="w-64 h-64 rounded-full border-2 border-primary-foreground/10 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border border-primary-foreground/15 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-primary-foreground/5 border border-primary-foreground/20 flex items-center justify-center">
                    <Shield className="w-16 h-16 text-primary-foreground/40" />
                  </div>
                </div>
              </div>
              {/* Orbiting dots */}
              <div className="absolute inset-0 animate-[spin_20s_linear_infinite]">
                <div className="absolute top-0 left-1/2 w-3 h-3 rounded-full bg-accent -translate-x-1/2" />
              </div>
              <div className="absolute inset-4 animate-[spin_15s_linear_infinite_reverse]">
                <div className="absolute bottom-0 left-1/2 w-2 h-2 rounded-full bg-secondary -translate-x-1/2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embassy Administration */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                {adminBenefits.map((benefit, i) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3 p-4 rounded-xl border border-border/60 bg-card"
                  >
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-3">
                For Embassies & Consulates
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
                Embassy Administration
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Embassies and consulates benefit from a comprehensive digital
                infrastructure that modernizes administrative operations,
                providing real-time oversight and streamlined request management.
              </p>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border/50">
                <Building2 className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Administrative Dashboard
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Centralized management for all consular operations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demonstration Section */}
      <section id="demo" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-3">
              Platform Demonstration
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Explore the Platform
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Discover how our digital consular services platform operates.
              Access the demonstration environment to explore the citizen portal
              and the administrative dashboard used by consular staff to manage
              requests digitally.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              <div className="p-6 rounded-2xl border border-border bg-card text-left">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif font-semibold text-foreground mb-2">
                  Citizen Portal
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Experience the citizen-facing interface: document vault,
                  consular services, and identity verification.
                </p>
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => navigate("/auth")}
                >
                  Access Citizen Portal
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="p-6 rounded-2xl border border-border bg-card text-left">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-serif font-semibold text-foreground mb-2">
                  Administrative Dashboard
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Explore how consular staff manage citizen requests, validate
                  documents, and oversee operations.
                </p>
                <Button
                  variant="outline"
                  className="w-full border-accent text-accent hover:bg-accent/10"
                  onClick={() => navigate("/admin-auth")}
                >
                  Access Admin Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-3xl border border-border bg-card p-12 md:p-16 text-center">
            <Handshake className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Institutional Collaboration
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
              This platform is designed to support modern diplomatic services
              and improve administrative accessibility for citizens abroad. We
              welcome collaboration with governments, embassies, and
              international institutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
              >
                <Mail className="w-4 h-4" />
                Contact Us
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-muted"
              >
                Request Information
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Landmark className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-serif text-sm font-semibold">
                  RÉPUBLIQUE GABONAISE
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Digital Consular Services Portal. A secure platform for
                administrative services abroad.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">
                Services
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Passport Services</li>
                <li>Consular Registration</li>
                <li>Civil Status Documents</li>
                <li>Identity Verification</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">
                Platform
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Citizen Portal</li>
                <li>Digital Security</li>
                <li>Administration</li>
                <li>Documentation</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">
                Contact
              </p>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Embassy Location
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" /> +241 XX XX XX XX
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" /> contact@embassy.ga
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Mon-Fri: 9h-17h
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} République Gabonaise — Ministère des
              Affaires Étrangères
            </p>
            <p className="text-[10px] text-muted-foreground/50">
              Powered by secure digital identity infrastructure — INOV E-TECH
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
