import { useState, useEffect } from "react";
import { GabonLogo } from "@/components/GabonLogo";
import { BiometricButton } from "@/components/BiometricButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Fingerprint, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [nip, setNip] = useState("");
  const [showNip, setShowNip] = useState(false);
  const [step, setStep] = useState<"nip" | "verifying" | "biometric">("nip");
  const [error, setError] = useState("");
  const [loadingProgress, setLoadingProgress] = useState(0);
  const navigate = useNavigate();

  const handleNipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nip.length < 10) {
      setError("Le NIP doit contenir au moins 10 caractères");
      return;
    }
    setError("");
    setStep("verifying");
  };

  // DGDI Verification simulation
  useEffect(() => {
    if (step === "verifying") {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep("biometric"), 500);
            return 100;
          }
          return prev + 2;
        });
      }, 60);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleBiometricSuccess = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen gabon-gradient blockchain-mesh coat-of-arms flex flex-col items-center justify-center p-6">
      {/* Network pattern overlay */}
      <div className="fixed inset-0 network-pattern opacity-30 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-md space-y-8 animate-fade-in">
        {/* Logo */}
        <div className="flex justify-center">
          <GabonLogo size="xl" />
        </div>

        {/* Auth Card - Glassmorphism */}
        <div className="relative p-6 rounded-2xl glass-card overflow-hidden">
          {/* Blockchain decorative nodes */}
          <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-gold/20 border border-gold/40 animate-blockchain-pulse" />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 rounded-full bg-emerald/30 border border-emerald/50 animate-blockchain-pulse" style={{ animationDelay: "0.5s" }} />
          <div className="absolute top-1/2 -left-1 w-3 h-3 rounded-full bg-gold/15 border border-gold/30 animate-blockchain-pulse" style={{ animationDelay: "1s" }} />
          
          {/* Blockchain connecting lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" style={{ zIndex: -1 }}>
            <line x1="-12" y1="-12" x2="50" y2="50" stroke="hsl(43, 65%, 52%)" strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="4 4" />
            <line x1="calc(100% + 8)" y1="calc(100% + 8)" x2="calc(100% - 50)" y2="calc(100% - 50)" stroke="hsl(163, 100%, 30%)" strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="4 4" />
          </svg>
          
          {step === "nip" && (
            <form onSubmit={handleNipSubmit} className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-xl font-serif font-bold text-foreground">
                  Accès Sécurisé
                </h2>
                <p className="text-sm text-muted-foreground">
                  Portail d'Authentification Multi-Niveau
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nip" className="text-sm font-medium text-foreground">
                    Numéro d'Identifiant Personnel (NIP)
                  </Label>
                  <div className="relative">
                    <Input
                      id="nip"
                      type={showNip ? "text" : "password"}
                      value={nip}
                      onChange={(e) => setNip(e.target.value)}
                      placeholder="Entrez votre NIP"
                      className="h-12 glass-surface text-foreground placeholder:text-muted-foreground pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNip(!showNip)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showNip ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {error && (
                    <p className="text-sm text-destructive">{error}</p>
                  )}
                </div>

                <Button type="submit" variant="sovereign" className="w-full" size="lg">
                  <Shield className="w-5 h-5" />
                  Vérifier l'identité
                </Button>
              </div>

              <div className="pt-4 border-t border-gold/20">
                <p className="text-xs text-center text-muted-foreground">
                  Connexion sécurisée via l'infrastructure ANINF/DGDI
                </p>
              </div>
            </form>
          )}

          {step === "verifying" && (
            <div className="space-y-6 py-8">
              <div className="text-center space-y-2">
                <h2 className="text-xl font-serif font-bold text-foreground">
                  Vérification en cours
                </h2>
                <p className="text-sm text-gold animate-pulse">
                  Connexion avec la base DGDI Libreville...
                </p>
              </div>

              {/* Loading Bar */}
              <div className="space-y-3">
                <div className="h-2 rounded-full bg-navy-medium overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-gold via-emerald to-gold transition-all duration-100"
                    style={{ width: `${loadingProgress}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Authentification NIP</span>
                  <span>{loadingProgress}%</span>
                </div>
              </div>

              {/* Status indicators */}
              <div className="space-y-2">
                <div className={`flex items-center gap-2 text-sm ${loadingProgress > 30 ? "text-emerald" : "text-muted-foreground"}`}>
                  <CheckCircle2 className={`w-4 h-4 ${loadingProgress > 30 ? "animate-node-connect" : "opacity-30"}`} />
                  Connexion au serveur ANINF
                </div>
                <div className={`flex items-center gap-2 text-sm ${loadingProgress > 60 ? "text-emerald" : "text-muted-foreground"}`}>
                  <CheckCircle2 className={`w-4 h-4 ${loadingProgress > 60 ? "animate-node-connect" : "opacity-30"}`} />
                  Vérification NIP dans la base DGDI
                </div>
                <div className={`flex items-center gap-2 text-sm ${loadingProgress > 90 ? "text-emerald" : "text-muted-foreground"}`}>
                  <CheckCircle2 className={`w-4 h-4 ${loadingProgress > 90 ? "animate-node-connect" : "opacity-30"}`} />
                  Préparation de la preuve de vie
                </div>
              </div>
            </div>
          )}

          {step === "biometric" && (
            <div className="space-y-6 py-4">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald/20 text-emerald text-sm mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                  NIP Vérifié
                </div>
                <h2 className="text-xl font-serif font-bold text-foreground">
                  Vérification Biométrique
                </h2>
                <p className="text-sm text-muted-foreground">
                  Authentification Biométrique Certifiée
                </p>
              </div>

              <div className="flex flex-col items-center space-y-4">
                <BiometricButton onSuccess={handleBiometricSuccess} />
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <Fingerprint className="w-4 h-4 text-gold" />
                  Scan FaceID / Liveness Detection
                </p>
              </div>

              <Button
                variant="outline"
                className="w-full border-gold/30 hover:bg-gold/10"
                onClick={() => {
                  setStep("nip");
                  setLoadingProgress(0);
                }}
              >
                Retour
              </Button>
            </div>
          )}
        </div>

        {/* State Footer */}
        <div className="text-center space-y-2">
          <p className="text-xs text-muted-foreground">
            République Gabonaise • Ministère de l'Intérieur
          </p>
          <p className="text-xs text-gold/50">
            Propriété de l'État Gabonais - Sécurisé par INOV E-TECH
          </p>
        </div>
      </div>
    </div>
  );
}