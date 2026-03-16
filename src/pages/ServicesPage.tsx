import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Users, User, Flag, Stamp } from "lucide-react";
import { Button } from "@/components/ui/button";
import gabonCoatOfArms from "@/assets/gabon-coat-of-arms.png";

const membres = [
  { nom: "À définir", fonction: "Premier Conseiller", departement: "Chancellerie" },
  { nom: "À définir", fonction: "Deuxième Conseiller", departement: "Affaires Consulaires" },
  { nom: "À définir", fonction: "Attaché Culturel", departement: "Culture & Éducation" },
  { nom: "À définir", fonction: "Attaché de Défense", departement: "Défense & Sécurité" },
  { nom: "À définir", fonction: "Secrétaire", departement: "Administration" },
  { nom: "À définir", fonction: "Agent Consulaire", departement: "Services Consulaires" },
];

const drapeauColors = [
  {
    color: "Le vert",
    bg: "bg-emerald-500",
    description: "Symbole de la forêt équatoriale qui couvre la majorité du territoire, évoque la fertilité et la richesse agricole.",
  },
  {
    color: "Le jaune",
    bg: "bg-jaune",
    description: "Symbole de l'équateur qui traverse le territoire d'ouest vers l'est évoque le soleil, la richesse minière et l'hospitalité légendaire de la population gabonaise.",
  },
  {
    color: "Le bleu",
    bg: "bg-primary",
    description: "Symbole de la mer qui baigne les côtes du Gabon, représente aussi les nombreux cours d'eaux qui sillonnent le pays, le ciel et l'image de paix que reflète le Gabon.",
  },
];

export default function ServicesPage() {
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
            <p className="font-serif font-bold text-sm text-foreground tracking-wide">LES SERVICES</p>
            <p className="text-[10px] text-muted-foreground tracking-widest uppercase">Symboles & Membres de l'Ambassade</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 space-y-16">
        {/* BLOC 1 : Le Drapeau et le Sceau */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center">
              <Flag className="w-8 h-8 text-gold" />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Le Drapeau et le Sceau
            </h1>
            <div className="h-1 w-20 mx-auto rounded-full bg-gradient-to-r from-emerald via-jaune to-primary" />
          </div>

          {/* Le Drapeau */}
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-serif font-semibold text-foreground flex items-center gap-3">
              <Flag className="w-5 h-5 text-gold" />
              Le Drapeau
            </h2>

            <div className="flex rounded-xl overflow-hidden shadow-lg h-20 sm:h-28 max-w-md">
              <div className="flex-1 bg-emerald-500" />
              <div className="flex-1 bg-jaune" />
              <div className="flex-1 bg-primary" />
            </div>

            <div className="grid gap-4 sm:gap-5">
              {drapeauColors.map((item, i) => (
                <motion.div
                  key={item.color}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                  className="flex gap-4 items-start p-4 sm:p-5 rounded-xl bg-card border border-border/50 hover:border-gold/30 transition-colors"
                >
                  <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${item.bg} shadow-md`} />
                  <div>
                    <p className="font-semibold text-sm text-foreground">{item.color}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-1">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Le Sceau */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-5"
          >
            <h2 className="text-xl md:text-2xl font-serif font-semibold text-foreground flex items-center gap-3">
              <Stamp className="w-5 h-5 text-gold" />
              Le Sceau
            </h2>

            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-primary/5" />
              <div className="relative p-6 sm:p-8 border border-border/50 rounded-2xl space-y-4">
                <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
                  Le sceau de la République gabonaise est une <span className="font-semibold text-gold">« Maternité Allaitant »</span>, c'est-à-dire une mère qui allaite son enfant. La mère représente la République, l'État Gabonais qui nourrit ses enfants, les protège, les soigne, les éduque et veille en permanence sur leur bonheur.
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
                  L'enfant représente chacun d'entre nous, membre d'une famille, la nation gabonaise à qui nous devons respect, obéissance et amour.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* BLOC 2 : Membres de l'Ambassade */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center">
              <Users className="w-8 h-8 text-gold" />
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              Les Membres de l'Ambassade
            </h2>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              L'équipe diplomatique et administrative au service des relations bilatérales et de la communauté gabonaise.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {membres.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                className="p-5 rounded-xl bg-card border border-border/50 hover:border-gold/30 transition-colors text-center space-y-3"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-muted border border-border/50 flex items-center justify-center">
                  <User className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{m.nom}</p>
                  <p className="text-xs font-semibold text-gold">{m.fonction}</p>
                  <p className="text-xs text-muted-foreground mt-1">{m.departement}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>

      <footer className="state-footer">
        Propriété de l'État Gabonais — Sécurisé par INOV E-TECH
      </footer>
    </div>
  );
}
