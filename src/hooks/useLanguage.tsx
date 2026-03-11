import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "FR" | "EN" | "RW";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  "nav.ambassade": { FR: "L'Ambassade", EN: "The Embassy", RW: "Ambasade" },
  "nav.gabon": { FR: "Aller au Gabon", EN: "Visit Gabon", RW: "Gusura Gabon" },
  "nav.services": { FR: "Services aux Gabonais", EN: "Services", RW: "Serivisi" },
  "nav.actualites": { FR: "Actualités", EN: "News", RW: "Amakuru" },
  "nav.ressources": { FR: "Ressources", EN: "Resources", RW: "Ibikoresho" },
  "nav.boite": { FR: "Boîte à idées", EN: "Idea Box", RW: "Igitekerezo" },
  "nav.contact": { FR: "Contact", EN: "Contact", RW: "Twandikire" },
  "hero.badge": { FR: "Représentation Diplomatique Officielle", EN: "Official Diplomatic Mission", RW: "Ambasade y'Igihugu" },
  "hero.title1": { FR: "Ambassade de la", EN: "Embassy of the", RW: "Ambasade ya" },
  "hero.title2": { FR: "République Gabonaise", EN: "Gabonese Republic", RW: "Repubulika ya Gabon" },
  "hero.subtitle": { FR: "auprès de la République du Rwanda", EN: "to the Republic of Rwanda", RW: "mu Rwanda" },
  "hero.desc": {
    FR: "Au carrefour de l'Afrique Centrale et de l'Est, l'Ambassade du Gabon à Kigali œuvre pour le renforcement des liens fraternels et la modernisation des services consulaires grâce à la plateforme Gabon ID.",
    EN: "At the crossroads of Central and East Africa, the Embassy of Gabon in Kigali works to strengthen fraternal ties and modernize consular services through the Gabon ID platform.",
    RW: "Ambasade ya Gabon i Kigali ikorera gukomeza ubucuti n'ubukungu hagati y'ibihugu byombi.",
  },
  "hero.cta": { FR: "Accéder à mon Espace Gabon ID", EN: "Access my Gabon ID Space", RW: "Injira muri Gabon ID" },
  "hero.services": { FR: "Nos Services", EN: "Our Services", RW: "Serivisi zacu" },
  "hero.blockchain": { FR: "Sécurisé Blockchain", EN: "Blockchain Secured", RW: "Ikintu cyizewe" },
  "hero.enrolled": { FR: "Citoyens Enrôlés", EN: "Enrolled Citizens", RW: "Abaturage banditswe" },
  "services.label": { FR: "Services Consulaires", EN: "Consular Services", RW: "Serivisi z'Ambasade" },
  "services.title": { FR: "Services Rapides", EN: "Quick Services", RW: "Serivisi Zihuse" },
  "services.desc": { FR: "Accédez à l'ensemble des services consulaires de manière sécurisée et dématérialisée.", EN: "Access all consular services securely and digitally.", RW: "Bonera serivisi zose mu buryo bwizewe." },
  "services.more": { FR: "En savoir plus", EN: "Learn more", RW: "Menya byinshi" },
  "gabon.label": { FR: "Découvrir le Gabon", EN: "Discover Gabon", RW: "Menya Gabon" },
  "gabon.title": { FR: "Aller au Gabon", EN: "Visit Gabon", RW: "Gusura Gabon" },
  "gabon.visa": { FR: "Visas & Immigration", EN: "Visas & Immigration", RW: "Viza" },
  "gabon.visa.desc": { FR: "Procédures de visa, permis de séjour et formalités d'entrée au Gabon.", EN: "Visa procedures, residence permits and entry formalities.", RW: "Ibyerekeye viza n'inyandiko z'urugendo." },
  "gabon.tourisme": { FR: "Tourisme & Culture", EN: "Tourism & Culture", RW: "Ubukerarugendo" },
  "gabon.tourisme.desc": { FR: "Parcs nationaux, plages, forêts tropicales et richesse culturelle.", EN: "National parks, beaches, rainforests and cultural heritage.", RW: "Parike, imiraba n'umuco." },
  "gabon.invest": { FR: "Investissement", EN: "Investment", RW: "Ishoramari" },
  "gabon.invest.desc": { FR: "Opportunités d'affaires, zones économiques et partenariats.", EN: "Business opportunities, economic zones and partnerships.", RW: "Amahirwe y'ubucuruzi." },
  "ambassade.label": { FR: "L'Ambassade", EN: "The Embassy", RW: "Ambasade" },
  "ambassade.title": { FR: "Une Représentation au Service de la Nation", EN: "A Mission Serving the Nation", RW: "Umurimo w'Igihugu" },
  "ambassade.desc": {
    FR: "L'Ambassade de la République Gabonaise à Kigali assure la représentation diplomatique du Gabon au Rwanda et la protection de ses ressortissants.",
    EN: "The Embassy of the Gabonese Republic in Kigali ensures the diplomatic representation of Gabon in Rwanda and the protection of its nationals.",
    RW: "Ambasade ya Gabon i Kigali ishinzwe guhagararira igihugu no kurinda abaturage bayo.",
  },
  "ambassade.address": { FR: "Adresse", EN: "Address", RW: "Aderesi" },
  "ambassade.phone": { FR: "Téléphone", EN: "Phone", RW: "Telefone" },
  "ambassade.hours": { FR: "Horaires de Service", EN: "Service Hours", RW: "Amasaha y'akazi" },
  "ambassade.emergency": {
    FR: "⚠️ En cas d'urgence consulaire en dehors des heures, utilisez le bouton SOS de votre espace Gabon ID.",
    EN: "⚠️ For consular emergencies outside hours, use the SOS button in your Gabon ID space.",
    RW: "⚠️ Mu gihe cy'ihutirwa, koresha buto ya SOS muri Gabon ID.",
  },
  "coop.label": { FR: "Coopération Bilatérale", EN: "Bilateral Cooperation", RW: "Ubufatanye" },
  "coop.title": { FR: "Gabon – Rwanda : Axes de Coopération", EN: "Gabon – Rwanda: Cooperation Areas", RW: "Gabon – Rwanda: Ubufatanye" },
  "news.label": { FR: "Actualités", EN: "News", RW: "Amakuru" },
  "news.title": { FR: "Dernières Nouvelles", EN: "Latest News", RW: "Amakuru Mashya" },
  "ressources.label": { FR: "Documents Officiels", EN: "Official Documents", RW: "Inyandiko z'Ubuyobozi" },
  "ressources.title": { FR: "Ressources & Téléchargements", EN: "Resources & Downloads", RW: "Ibikoresho" },
  "boite.label": { FR: "Espace Participatif", EN: "Community Space", RW: "Uruhare rw'Abaturage" },
  "boite.title": { FR: "Boîte à Idées", EN: "Idea Box", RW: "Igitekerezo" },
  "boite.desc": { FR: "Partagez vos suggestions pour améliorer les services consulaires et la vie de la diaspora gabonaise.", EN: "Share your suggestions to improve consular services and diaspora life.", RW: "Sangira ibitekerezo byawe." },
  "boite.placeholder": { FR: "Partagez votre idée ou suggestion...", EN: "Share your idea or suggestion...", RW: "Sangira igitekerezo cyawe..." },
  "boite.submit": { FR: "Envoyer ma suggestion", EN: "Submit suggestion", RW: "Ohereza igitekerezo" },
  "boite.success": { FR: "✅ Merci ! Votre suggestion a été transmise à l'Ambassade.", EN: "✅ Thank you! Your suggestion has been sent.", RW: "✅ Murakoze! Igitekerezo cyanyu cyoherejwe." },
  "contact.label": { FR: "Nous Contacter", EN: "Contact Us", RW: "Twandikire" },
  "contact.title": { FR: "Contactez l'Ambassade", EN: "Contact the Embassy", RW: "Twandikire Ambasade" },
  "students.badge": { FR: "Étudiants Gabonais au Rwanda", EN: "Gabonese Students in Rwanda", RW: "Abanyeshuri b'Abagabonais mu Rwanda" },
  "students.title": { FR: "Votre Identité Numérique Souveraine", EN: "Your Sovereign Digital Identity", RW: "Indangamuntu yawe y'Ikoranabuhanga" },
  "students.desc": {
    FR: "Avec Gabon ID, sécurisez vos documents académiques, effectuez votre recensement semestriel et accédez aux services consulaires depuis votre smartphone.",
    EN: "With Gabon ID, secure your academic documents, complete your semester check-in and access consular services from your phone.",
    RW: "Na Gabon ID, bika inyandiko zawe, ukore ibarura kandi ubone serivisi.",
  },
  "footer.brand.desc": { FR: "Plateforme souveraine de gestion de l'identité numérique des citoyens gabonais à l'étranger.", EN: "Sovereign platform for Gabonese citizen digital identity management abroad.", RW: "Urubuga rw'indangamuntu z'Abagabonais mu mahanga." },
  "footer.nav": { FR: "Navigation", EN: "Navigation", RW: "Uburyo" },
  "footer.emergency": { FR: "Urgence Consulaire", EN: "Consular Emergency", RW: "Ihutirwa" },
  "footer.emergency.desc": { FR: "En cas d'urgence, accédez à votre espace Gabon ID et activez le bouton SOS.", EN: "In case of emergency, access your Gabon ID space and activate the SOS button.", RW: "Mu gihe cy'ihutirwa, injira muri Gabon ID ukande SOS." },
  "footer.copyright": { FR: "République Gabonaise • Ministère des Affaires Étrangères", EN: "Gabonese Republic • Ministry of Foreign Affairs", RW: "Repubulika ya Gabon • Minisiteri y'Ububanyi n'Amahanga" },
  "footer.secured": { FR: "Propriété de l'État Gabonais - Sécurisé par INOV E-TECH", EN: "Property of the Gabonese State - Secured by INOV E-TECH", RW: "Umutungo wa Leta ya Gabon - Ifashwe na INOV E-TECH" },
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "FR",
  setLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("FR");

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
