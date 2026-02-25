import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Gardien de Reliquaire Kota — Symbole du Coffre-fort / Vault
 * Figure dorée géométrique tenant un document, inspirée de l'art Kota du Gabon.
 */
export function KotaReliquaryIcon({ className = "w-6 h-6", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
    >
      {/* Crête / Coiffe semi-circulaire */}
      <path
        d="M22 16 C22 6 42 6 42 16"
        stroke="currentColor"
        strokeWidth={strokeWidth * 1.2}
        strokeLinecap="round"
      />
      {/* Rayures sur la crête */}
      <line x1="29" y1="8" x2="29" y2="14" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      <line x1="32" y1="7" x2="32" y2="14" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      <line x1="35" y1="8" x2="35" y2="14" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />

      {/* Visage ovale géométrique */}
      <ellipse
        cx="32"
        cy="24"
        rx="10"
        ry="11"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="none"
      />

      {/* Axe vertical du visage */}
      <line x1="32" y1="15" x2="32" y2="33" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      {/* Axe horizontal des yeux */}
      <line x1="24" y1="22" x2="40" y2="22" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />

      {/* Yeux — barres horizontales Kota */}
      <line x1="26" y1="22" x2="30" y2="22" stroke="currentColor" strokeWidth={strokeWidth * 1.2} strokeLinecap="round" />
      <line x1="34" y1="22" x2="38" y2="22" stroke="currentColor" strokeWidth={strokeWidth * 1.2} strokeLinecap="round" />

      {/* Nez — petit trait */}
      <line x1="32" y1="25" x2="32" y2="28" stroke="currentColor" strokeWidth={strokeWidth * 0.8} strokeLinecap="round" />

      {/* Bouche */}
      <line x1="30" y1="30" x2="34" y2="30" stroke="currentColor" strokeWidth={strokeWidth * 0.7} strokeLinecap="round" />

      {/* Oreilles géométriques */}
      <rect x="20" y="20" width="3" height="6" rx="1" stroke="currentColor" strokeWidth={strokeWidth * 0.7} fill="none" />
      <rect x="41" y="20" width="3" height="6" rx="1" stroke="currentColor" strokeWidth={strokeWidth * 0.7} fill="none" />

      {/* Cou */}
      <line x1="30" y1="35" x2="30" y2="40" stroke="currentColor" strokeWidth={strokeWidth * 0.8} />
      <line x1="34" y1="35" x2="34" y2="40" stroke="currentColor" strokeWidth={strokeWidth * 0.8} />

      {/* Corps / torse — forme rectangulaire */}
      <rect
        x="22"
        y="40"
        width="20"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="none"
      />

      {/* Document au centre du corps */}
      <rect x="27" y="44" width="10" height="12" rx="1" stroke="currentColor" strokeWidth={strokeWidth * 0.7} fill="none" />
      {/* Coin plié du document */}
      <path d="M34 44 L37 47" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      {/* Lignes de texte sur le document */}
      <line x1="29" y1="48" x2="35" y2="48" stroke="currentColor" strokeWidth={strokeWidth * 0.4} strokeLinecap="round" />
      <line x1="29" y1="50" x2="35" y2="50" stroke="currentColor" strokeWidth={strokeWidth * 0.4} strokeLinecap="round" />
      <line x1="29" y1="52" x2="33" y2="52" stroke="currentColor" strokeWidth={strokeWidth * 0.4} strokeLinecap="round" />

      {/* Bras angulaires tenant le corps */}
      <path
        d="M22 42 L16 44 L16 52 L22 54"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M42 42 L48 44 L48 52 L42 54"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Mains */}
      <line x1="16" y1="52" x2="14" y2="54" stroke="currentColor" strokeWidth={strokeWidth * 0.7} strokeLinecap="round" />
      <line x1="48" y1="52" x2="50" y2="54" stroke="currentColor" strokeWidth={strokeWidth * 0.7} strokeLinecap="round" />
    </svg>
  );
}
