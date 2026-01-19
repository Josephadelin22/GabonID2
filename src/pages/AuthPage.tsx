import { useState } from "react";
import { GabonLogo } from "@/components/GabonLogo";
import { BiometricButton } from "@/components/BiometricButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Fingerprint, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [nip, setNip] = useState("");
  const [showNip, setShowNip] = useState(false);
  const [step, setStep] = useState<"nip" | "biometric">("nip");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleNipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nip.length < 10) {
      setError("Le NIP doit contenir au moins 10 caractères");
      return;
    }
    setError("");
    setStep("biometric");
  };

  const handleBiometricSuccess = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen gabon-gradient blockchain-mesh flex flex-col items-center justify-center p-6">
      {/* Network pattern overlay */}
      <div className="fixed inset-0 network-pattern opacity-30 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-md space-y-8 animate-fade-in">
        {/* Logo */}
        <div className="flex justify-center">
          <GabonLogo size="xl" />
        </div>

        {/* Auth Card */}
        <div className="relative p-6 rounded-2xl bg-card/80 backdrop-blur-lg border border-border/50 shadow-2xl">
          {/* Decorative blockchain nodes */}
          <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-gold/20 border border-gold/40" />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 rounded-full bg-emerald/30 border border-emerald/50" />
          
          {step === "nip" ? (
            <form onSubmit={handleNipSubmit} className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-xl font-serif font-bold text-foreground">
                  Authentification Sécurisée
                </h2>
                <p className="text-sm text-muted-foreground">
                  Connectez-vous à la base de données DGDI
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
                      className="h-12 bg-navy-medium border-border/50 text-foreground placeholder:text-muted-foreground pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNip(!showNip)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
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

              <div className="pt-4 border-t border-border/50">
                <p className="text-xs text-center text-muted-foreground">
                  Connexion sécurisée via l'infrastructure ANINF/DGDI
                </p>
              </div>
            </form>
          ) : (
            <div className="space-y-6 py-4">
              <div className="text-center space-y-2">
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
                  Posez votre doigt pour la preuve de vie
                </p>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => setStep("nip")}
              >
                Retour
              </Button>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          République Gabonaise • Ministère de l'Intérieur
        </p>
      </div>
    </div>
  );
}
