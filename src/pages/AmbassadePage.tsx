import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Building2, Globe2, MapPin, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import gabonCoatOfArms from "@/assets/gabon-coat-of-arms.png";

export default function AmbassadePage() {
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
            <p className="font-serif font-bold text-sm text-foreground tracking-wide">L'AMBASSADE</p>
            <p className="text-[10px] text-muted-foreground tracking-widest uppercase">Présentation</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center">
            <Building2 className="w-10 h-10 text-gold" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Ambassade de la République Gabonaise
          </h1>
          <p className="text-lg text-gold font-semibold">auprès du Royaume du Maroc</p>
        </motion.section>

        {/* Présentation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-serif font-bold text-foreground flex items-center gap-3">
            <Globe2 className="w-6 h-6 text-gold" />
            Présentation
          </h2>
          <div className="p-6 rounded-xl bg-card border border-border/50 space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              L'Ambassade de la République Gabonaise au Royaume du Maroc est la représentation diplomatique officielle
              du Gabon à Rabat. Elle assure la promotion et la défense des intérêts de la République Gabonaise et de
              ses ressortissants sur le territoire marocain.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Établie dans le cadre des relations bilatérales historiques entre les deux nations, l'Ambassade constitue
              un pont essentiel entre le Gabon et le Maroc, deux pays unis par des liens d'amitié, de coopération et
              de solidarité au sein du continent africain.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sous la direction de Son Excellence Docteur Sylver Aboubakar MINKO MI-NSEME, Ambassadeur Haut Représentant,
              l'Ambassade œuvre quotidiennement au renforcement des relations diplomatiques, économiques, culturelles
              et humaines entre les deux pays.
            </p>
          </div>
        </motion.section>

        {/* Missions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-serif font-bold text-foreground flex items-center gap-3">
            <Shield className="w-6 h-6 text-gold" />
            Missions
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Protection consulaire", desc: "Assistance et protection des ressortissants gabonais résidant au Maroc ou en transit." },
              { title: "Relations diplomatiques", desc: "Développement et renforcement des relations bilatérales entre le Gabon et le Maroc." },
              { title: "Coopération économique", desc: "Promotion des échanges commerciaux et des investissements entre les deux pays." },
              { title: "Affaires culturelles", desc: "Promotion de la culture gabonaise et facilitation des échanges culturels et éducatifs." },
            ].map((m, i) => (
              <div key={i} className="p-5 rounded-xl bg-card border border-border/50 hover:border-gold/30 transition-colors space-y-2">
                <h3 className="text-sm font-bold text-foreground">{m.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Informations pratiques */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-serif font-bold text-foreground flex items-center gap-3">
            <MapPin className="w-6 h-6 text-gold" />
            Informations Pratiques
          </h2>
          <div className="p-6 rounded-xl bg-card border border-border/50 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">Adresse</p>
                <p className="text-xs text-muted-foreground">Rabat, Royaume du Maroc</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gold mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">Horaires d'ouverture</p>
                <p className="text-xs text-muted-foreground">Lundi – Vendredi : 09h00 – 16h00</p>
              </div>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
