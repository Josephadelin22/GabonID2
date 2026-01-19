import { useNavigate } from "react-router-dom";
import { GabonLogo } from "@/components/GabonLogo";
import { Button } from "@/components/ui/button";
import { Shield, Users, Lock, ArrowRight } from "lucide-react";

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gabon-gradient blockchain-mesh flex flex-col">
      {/* Network pattern overlay */}
      <div className="fixed inset-0 network-pattern opacity-20 pointer-events-none" />
      
      {/* Hero Section */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="space-y-8 animate-fade-in max-w-md">
          {/* Logo */}
          <GabonLogo size="xl" />
          
          {/* Tagline */}
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-foreground/90">
              Le Terminal Numérique du Citoyen Gabonais
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Sécurisez vos documents, accédez aux services consulaires et restez connecté à votre Nation, où que vous soyez.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: Lock, label: "Documents Sécurisés" },
              { icon: Shield, label: "Blockchain Certifié" },
              { icon: Users, label: "Services Consulaires" },
            ].map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card/30 border border-border/30"
              >
                <feature.icon className="w-6 h-6 text-gold" strokeWidth={1.5} />
                <span className="text-xs text-muted-foreground">{feature.label}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <Button
              variant="sovereign"
              size="xl"
              className="w-full"
              onClick={() => navigate("/auth")}
            >
              Accéder à mon compte
              <ArrowRight className="w-5 h-5" />
            </Button>
            
            <Button
              variant="gold-outline"
              size="lg"
              className="w-full"
              onClick={() => navigate("/admin")}
            >
              <Users className="w-5 h-5" />
              Vue Ambassadeur
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 p-6 text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-gold/60">
          <div className="w-8 h-[1px] bg-gold/30" />
          <Shield className="w-4 h-4" />
          <div className="w-8 h-[1px] bg-gold/30" />
        </div>
        <p className="text-xs text-muted-foreground">
          République Gabonaise • Ministère de l'Intérieur
        </p>
        <p className="text-xs text-gold/50">
          Propulsé par ANINF & INOV E-TECH
        </p>
      </footer>
    </div>
  );
}
