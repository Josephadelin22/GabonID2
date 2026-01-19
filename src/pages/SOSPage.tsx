import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  MapPin,
  Phone,
  User,
  Heart,
  CheckCircle2,
  Radio,
  AlertTriangle,
} from "lucide-react";

const mockUserData = {
  nip: "GAB-2024-123456",
  name: "Jean-Pierre Moussavou",
  bloodType: "O+",
  emergencyContact: "+241 77 XX XX XX",
  emergencyName: "Marie Moussavou (Mère)",
  location: {
    lat: -1.9403,
    lng: 29.8739,
    address: "Kigali, Rwanda",
  },
};

export default function SOSPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"sending" | "received" | "responding">("sending");

  useEffect(() => {
    const timer1 = setTimeout(() => setStatus("received"), 2000);
    const timer2 = setTimeout(() => setStatus("responding"), 4000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="min-h-screen bg-destructive/5">
      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center gap-4 p-4 border-b border-destructive/30 bg-destructive/10 backdrop-blur-sm">
        <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-lg font-serif font-bold text-destructive">Centre d'Urgence</h1>
          <p className="text-xs text-destructive/70">Alerte SOS activée</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-destructive text-destructive-foreground text-sm font-medium animate-pulse">
          <Radio className="w-4 h-4" />
          En cours
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Status Banner */}
        <div
          className={`p-4 rounded-xl border-2 ${
            status === "sending"
              ? "border-destructive bg-destructive/10"
              : status === "received"
              ? "border-gold bg-gold/10"
              : "border-emerald bg-emerald/10"
          } transition-all duration-500`}
        >
          <div className="flex items-center gap-3">
            {status === "sending" && (
              <>
                <AlertTriangle className="w-6 h-6 text-destructive animate-pulse" />
                <div>
                  <p className="font-medium text-destructive">Envoi de l'alerte...</p>
                  <p className="text-sm text-destructive/70">Transmission vers l'Ambassade</p>
                </div>
              </>
            )}
            {status === "received" && (
              <>
                <CheckCircle2 className="w-6 h-6 text-gold" />
                <div>
                  <p className="font-medium text-gold">Alerte reçue par l'Ambassade</p>
                  <p className="text-sm text-gold/70">Traitement en cours</p>
                </div>
              </>
            )}
            {status === "responding" && (
              <>
                <CheckCircle2 className="w-6 h-6 text-emerald" />
                <div>
                  <p className="font-medium text-emerald">Un agent vous contacte</p>
                  <p className="text-sm text-emerald/70">Restez en sécurité</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="relative h-48 rounded-xl overflow-hidden border border-border">
          <div className="absolute inset-0 bg-navy-medium flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-destructive mx-auto mb-2" />
              <p className="text-sm text-foreground">{mockUserData.location.address}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {mockUserData.location.lat.toFixed(4)}, {mockUserData.location.lng.toFixed(4)}
              </p>
            </div>
          </div>
          {/* Pulse effect on map */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 rounded-full bg-destructive/50 animate-ping" />
          </div>
        </div>

        {/* User Profile Transmitted */}
        <section className="space-y-3">
          <h3 className="font-semibold text-foreground">Données transmises à l'Ambassade</h3>

          <div className="space-y-2">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
              <User className="w-5 h-5 text-gold" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Identifiant</p>
                <p className="font-medium text-foreground">{mockUserData.nip}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
              <Heart className="w-5 h-5 text-destructive" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Groupe Sanguin (CNAMGS)</p>
                <p className="font-medium text-foreground">{mockUserData.bloodType}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
              <Phone className="w-5 h-5 text-emerald" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Contact d'urgence</p>
                <p className="font-medium text-foreground">{mockUserData.emergencyName}</p>
                <p className="text-sm text-muted-foreground">{mockUserData.emergencyContact}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="space-y-3">
          <Button variant="sos" className="w-full" size="lg">
            <Phone className="w-5 h-5" />
            Appeler l'Ambassade
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate("/dashboard")}
          >
            Annuler l'alerte
          </Button>
        </div>

        <p className="text-xs text-center text-muted-foreground">
          Votre position GPS est partagée en temps réel avec l'Ambassade du Gabon
        </p>
      </div>
    </div>
  );
}
