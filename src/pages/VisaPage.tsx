import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  FileText,
  ClipboardList,
  Upload,
  Send,
  Clock,
  AlertTriangle,
  DollarSign,
  Globe2,
  CheckCircle,
  ExternalLink,
  Plane,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import gabonCoatOfArms from "@/assets/gabon-coat-of-arms.png";

const steps = [
  { num: 1, title: "Choisir le type de visa", icon: FileText },
  { num: 2, title: "Remplir le formulaire", icon: ClipboardList },
  { num: 3, title: "Joindre les documents", icon: Upload },
  { num: 4, title: "Soumettre la demande", icon: Send },
];

const visaTypes = [
  {
    title: "Visa Entrée Unique",
    duration: "1 à 3 mois",
    cost: "70 EUR / 45 000 XAF",
    fees: "+ 15 EUR frais de dossier",
    desc: "Pour un séjour touristique, familial ou professionnel de courte durée au Gabon.",
  },
  {
    title: "Visa Entrées Multiples",
    duration: "6 mois",
    cost: "185 EUR / 120 000 XAF",
    fees: "+ 15 EUR frais de dossier",
    desc: "Pour les voyageurs fréquents nécessitant plusieurs entrées sur le territoire gabonais.",
  },
];

const requiredDocs = [
  "Copie de la page de données du passeport (validité minimum 6 mois)",
  "Photo d'identité couleur récente (35 × 45 mm, moins de 6 mois)",
  "Justificatif d'hébergement ou réservation d'hôtel",
  "Billet d'avion aller-retour ou itinéraire de voyage",
  "Attestation d'assurance voyage",
  "Lettre d'invitation (si applicable)",
];

const importantNotes = [
  "Le formulaire de demande de visa doit être complété en ligne. Toutes les informations doivent correspondre aux données du passeport.",
  "Le demandeur ne doit pas voyager avant la date d'arrivée spécifiée ni sans avoir reçu l'autorisation de voyage, sous peine de refoulement conformément à la Loi N°5/86 du 18 juin 1986.",
  "Le délai de traitement est de 72 heures après réception de la demande. Ce délai ne peut être réduit.",
  "Certains pays sont exemptés de visa en vertu d'accords bilatéraux avec le Gabon. Veuillez vérifier avant de soumettre votre demande.",
  "Le paiement est effectué à l'arrivée lors de la délivrance du sticker e-visa.",
];

const extensionRules = [
  "Un visa d'1 mois peut être prolongé de 2 mois",
  "Un visa de 2 mois peut être prolongé d'1 mois",
  "Un visa de 3 mois n'est pas prolongeable",
  "Un visa de 6 mois n'est pas prolongeable",
];

export default function VisaPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-16 gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <img src={gabonCoatOfArms} alt="Armoiries du Gabon" className="w-10 h-10 object-contain" />
          <div>
            <p className="font-serif font-bold text-sm text-foreground tracking-wide">DEMANDE DE VISA</p>
            <p className="text-[10px] text-muted-foreground tracking-widest uppercase">e-Visa Gabon</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-14">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center">
            <Plane className="w-10 h-10 text-gold" />
          </div>
          <h1 className="text-2xl md:text-4xl font-serif font-bold text-foreground">
            Autorisation Électronique de Voyage
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            La République Gabonaise a mis en place un visa électronique (e-Visa) pour faciliter l'entrée sur son territoire. 
            Effectuez votre demande de visa directement via la plateforme officielle.
          </p>
          <a
            href="https://evisa.dgdi.ga/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
          >
            <Button className="bg-gold hover:bg-gold/90 text-gold-foreground font-semibold gap-2">
              <ExternalLink className="w-4 h-4" />
              Accéder à la plateforme e-Visa
            </Button>
          </a>
        </motion.section>

        {/* Étapes */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-serif font-bold text-foreground flex items-center gap-3">
            <ClipboardList className="w-6 h-6 text-gold" />
            Procédure de demande
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                className="relative p-5 rounded-xl bg-card border border-border/50 hover:border-gold/30 transition-colors text-center space-y-3"
              >
                <div className="w-10 h-10 mx-auto rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center text-gold font-bold text-lg">
                  {step.num}
                </div>
                <step.icon className="w-5 h-5 mx-auto text-muted-foreground" />
                <p className="text-xs font-semibold text-foreground">{step.title}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Types de visa */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-serif font-bold text-foreground flex items-center gap-3">
            <DollarSign className="w-6 h-6 text-gold" />
            Types de visa & tarifs
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {visaTypes.map((visa, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-card border border-border/50 hover:border-gold/30 transition-colors space-y-3"
              >
                <h3 className="text-sm font-bold text-foreground">{visa.title}</h3>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-xs text-muted-foreground">Durée : {visa.duration}</span>
                </div>
                <div className="p-3 rounded-lg bg-gold/10 border border-gold/20">
                  <p className="text-sm font-bold text-gold">{visa.cost}</p>
                  <p className="text-[10px] text-muted-foreground">{visa.fees}</p>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{visa.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Documents requis */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-serif font-bold text-foreground flex items-center gap-3">
            <Upload className="w-6 h-6 text-gold" />
            Documents requis
          </h2>
          <div className="p-6 rounded-xl bg-card border border-border/50 space-y-3">
            {requiredDocs.map((doc, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <p className="text-xs text-muted-foreground">{doc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Informations importantes */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-serif font-bold text-foreground flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-gold" />
            Informations importantes
          </h2>
          <div className="space-y-3">
            {importantNotes.map((note, i) => (
              <div key={i} className="p-4 rounded-xl bg-card border border-border/50 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center text-gold font-bold text-xs shrink-0">
                  {i + 1}
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">{note}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Prolongation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-serif font-bold text-foreground flex items-center gap-3">
            <Globe2 className="w-6 h-6 text-gold" />
            Prolongation de visa
          </h2>
          <div className="p-6 rounded-xl bg-card border border-border/50 space-y-2">
            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
              Les visas délivrés par la République Gabonaise peuvent être prolongés auprès de la Direction Générale de la 
              Documentation et de l'Immigration (DGDI) à Libreville, selon les conditions suivantes :
            </p>
            {extensionRules.map((rule, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                <p className="text-xs text-muted-foreground">{rule}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* CTA final */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-center space-y-4 py-6"
        >
          <p className="text-sm text-muted-foreground">
            Pour toute question relative aux visas, contactez l'Ambassade du Gabon au Rwanda.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://evisa.dgdi.ga/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-gold hover:bg-gold/90 text-gold-foreground font-semibold gap-2">
                <ExternalLink className="w-4 h-4" />
                Plateforme e-Visa officielle
              </Button>
            </a>
            <Button
              variant="outline"
              className="border-gold/30 text-gold hover:bg-gold/10 gap-2"
              onClick={() => navigate("/ambassade")}
            >
              <FileText className="w-4 h-4" />
              Informations de l'Ambassade
            </Button>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
