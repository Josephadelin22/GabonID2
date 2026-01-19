import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  CreditCard,
  Smartphone,
  Building2,
  CheckCircle2,
  Share2,
  Wallet,
} from "lucide-react";

const services = [
  { id: "passport", name: "Frais de renouvellement Passeport", amount: 75000 },
  { id: "cni", name: "Renouvellement CNI", amount: 15000 },
  { id: "visa", name: "Frais de visa consulaire", amount: 50000 },
  { id: "certificate", name: "Certificat de nationalité", amount: 25000 },
];

const paymentMethods = [
  { id: "airtel", name: "Airtel Money", icon: Smartphone },
  { id: "moov", name: "Moov Money", icon: Smartphone },
  { id: "mtn", name: "MTN Mobile Money", icon: Smartphone },
  { id: "card", name: "Carte bancaire", icon: CreditCard },
];

export default function PaymentPage() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("");
  const [step, setStep] = useState<"select" | "pay" | "b2b" | "success">("select");

  const selectedServiceData = services.find((s) => s.id === selectedService);

  const handlePay = () => {
    setStep("success");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center gap-4 p-4 border-b border-border bg-card/80 backdrop-blur-sm">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => (step === "select" ? navigate("/dashboard") : setStep("select"))}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-lg font-serif font-bold text-foreground">Paiement</h1>
          <p className="text-xs text-muted-foreground">Frais consulaires et services</p>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {step === "select" && (
          <>
            {/* Service Selection */}
            <section className="space-y-3">
              <Label className="text-foreground">Sélectionnez un service</Label>
              <Select value={selectedService} onValueChange={setSelectedService}>
                <SelectTrigger className="h-12 bg-card border-border">
                  <SelectValue placeholder="Choisir un service" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {services.map((service) => (
                    <SelectItem key={service.id} value={service.id}>
                      <span>{service.name}</span>
                      <span className="ml-2 text-gold font-medium">
                        {service.amount.toLocaleString()} FCFA
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </section>

            {selectedService && (
              <>
                {/* Amount Display */}
                <div className="p-4 rounded-xl bg-gold/10 border border-gold/30 text-center">
                  <p className="text-sm text-muted-foreground">Montant à payer</p>
                  <p className="text-3xl font-bold text-gold mt-1">
                    {selectedServiceData?.amount.toLocaleString()} <span className="text-lg">FCFA</span>
                  </p>
                </div>

                {/* Payment Methods */}
                <section className="space-y-3">
                  <Label className="text-foreground">Mode de paiement</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setSelectedMethod(method.id)}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          selectedMethod === method.id
                            ? "border-gold bg-gold/10"
                            : "border-border bg-card hover:border-gold/50"
                        }`}
                      >
                        <method.icon
                          className={`w-6 h-6 mx-auto mb-2 ${
                            selectedMethod === method.id ? "text-gold" : "text-muted-foreground"
                          }`}
                        />
                        <p className="text-sm font-medium text-foreground">{method.name}</p>
                      </button>
                    ))}
                  </div>
                </section>

                <Button
                  variant="sovereign"
                  className="w-full"
                  size="lg"
                  disabled={!selectedMethod}
                  onClick={handlePay}
                >
                  <Wallet className="w-5 h-5" />
                  Payer maintenant
                </Button>
              </>
            )}

            {/* B2B Section */}
            <section className="pt-6 border-t border-border space-y-3">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Building2 className="w-5 h-5 text-gold" />
                Monétisation B2B
              </h3>
              <p className="text-sm text-muted-foreground">
                Partagez votre identité vérifiée avec des partenaires de confiance
              </p>

              <button
                onClick={() => setStep("b2b")}
                className="w-full p-4 rounded-xl border-2 border-gold/30 bg-card hover:border-gold transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                    <Share2 className="w-6 h-6 text-gold" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">
                      Partager mon identité avec ma Banque
                    </p>
                    <p className="text-sm text-muted-foreground">BGFIBank, BICIG...</p>
                  </div>
                </div>
              </button>
            </section>
          </>
        )}

        {step === "b2b" && (
          <div className="space-y-6 animate-fade-in">
            <div className="text-center py-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gold/20 flex items-center justify-center mb-4">
                <Share2 className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-xl font-serif font-bold text-foreground">
                Partage d'Identité KYC
              </h2>
              <p className="text-sm text-muted-foreground mt-2">
                Autorisez BGFIBank à vérifier votre identité
              </p>
            </div>

            <div className="p-4 rounded-xl bg-card border border-border space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Service</span>
                <span className="text-foreground">Vérification KYC</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Banque</span>
                <span className="text-foreground">BGFIBank</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Données partagées</span>
                <span className="text-foreground">Identité vérifiée</span>
              </div>
              <div className="pt-3 border-t border-border">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Frais de vérification</span>
                  <span className="text-gold font-medium">500 FCFA</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Inclus dans les frais bancaires
                </p>
              </div>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              Ce service génère des revenus pour l'État gabonais et INOV E-TECH
            </p>

            <Button variant="sovereign" className="w-full" size="lg" onClick={handlePay}>
              Autoriser le partage
            </Button>
          </div>
        )}

        {step === "success" && (
          <div className="space-y-6 animate-scale-in text-center py-12">
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald/20 flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-emerald" />
            </div>
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground">
                Transaction Réussie
              </h2>
              <p className="text-muted-foreground mt-2">
                Votre paiement a été traité avec succès
              </p>
            </div>

            <div className="p-4 rounded-xl bg-card border border-border">
              <p className="text-sm text-muted-foreground">Référence</p>
              <p className="font-mono text-gold">GAB-TRX-2024-789456</p>
            </div>

            <Button variant="gold" className="w-full" onClick={() => navigate("/dashboard")}>
              Retour au tableau de bord
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
