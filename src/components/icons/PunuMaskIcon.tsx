import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Buste féminin de profil — Symbole d'Identité / Profil
 * Inspiré des coiffures traditionnelles gabonaises, boucles d'oreilles créoles,
 * bandeau bordeaux et silhouette élégante.
 */
export function PunuMaskIcon({ className = "w-6 h-6", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
    >
      {/* Chevelure volumineuse — chignon haut */}
      <path
        d="M38 12 C42 10 46 12 48 16 C50 20 50 26 48 30 C46 28 44 26 42 26"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M38 12 C34 8 28 6 24 8 C20 10 18 14 18 20 C18 26 20 30 24 32"
        fill="currentColor"
        opacity="0.85"
      />
      {/* Lignes de tresses dans la chevelure */}
      <path d="M22 12 C24 10 28 8 32 9" stroke="currentColor" strokeWidth={strokeWidth * 0.4} opacity="0.5" />
      <path d="M20 16 C22 13 28 10 34 11" stroke="currentColor" strokeWidth={strokeWidth * 0.4} opacity="0.5" />
      <path d="M19 20 C21 17 27 13 36 13" stroke="currentColor" strokeWidth={strokeWidth * 0.4} opacity="0.5" />
      <path d="M19 24 C21 20 28 16 40 16" stroke="currentColor" strokeWidth={strokeWidth * 0.4} opacity="0.5" />
      <path d="M20 28 C24 24 32 20 44 20" stroke="currentColor" strokeWidth={strokeWidth * 0.4} opacity="0.5" />

      {/* Bandeau bordeaux */}
      <path
        d="M24 22 C28 18 36 16 42 18"
        stroke="hsl(0, 50%, 35%)"
        strokeWidth={strokeWidth * 1.8}
        strokeLinecap="round"
        fill="none"
      />
      {/* Petits motifs sur le bandeau */}
      <rect x="30" y="17" width="2" height="2" fill="hsl(0, 50%, 35%)" opacity="0.8" rx="0.3" />
      <rect x="34" y="16.5" width="2" height="2" fill="hsl(0, 50%, 35%)" opacity="0.8" rx="0.3" />

      {/* Visage — profil droit */}
      <path
        d="M30 24 C28 24 26 26 26 28 L26 34 C26 36 27 38 28 40 L30 42 C31 43 32 44 32 46 L32 48 C30 48 28 46 28 44"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      
      {/* Front et nez — profil */}
      <path
        d="M30 24 L32 24 C36 24 38 26 38 28 L38 30 L40 32 L38 34 L38 36 C38 38 36 40 34 42"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Œil fermé — paupière */}
      <path d="M31 30 C32 29 34 29 35 30" stroke="currentColor" strokeWidth={strokeWidth * 0.9} strokeLinecap="round" />
      {/* Cils */}
      <path d="M35 30 L36 29" stroke="currentColor" strokeWidth={strokeWidth * 0.5} strokeLinecap="round" />

      {/* Lèvres */}
      <path d="M36 37 C37 36.5 38 37 39 38" stroke="hsl(0, 50%, 40%)" strokeWidth={strokeWidth * 0.9} strokeLinecap="round" />
      <path d="M36 38 C37 38.5 38 38 39 38" stroke="hsl(0, 50%, 40%)" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />

      {/* Oreille */}
      <path d="M28 30 C26 30 25 32 26 34" stroke="currentColor" strokeWidth={strokeWidth * 0.8} strokeLinecap="round" fill="none" />

      {/* Boucle d'oreille créole */}
      <circle cx="26" cy="38" r="4" stroke="currentColor" strokeWidth={strokeWidth * 0.9} fill="none" />
      <circle cx="26" cy="38" r="2.5" stroke="currentColor" strokeWidth={strokeWidth * 0.5} fill="none" />

      {/* Menton et cou */}
      <path
        d="M34 42 C36 44 36 46 34 48 L34 52"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M28 44 L28 52"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
      />

      {/* Épaule / col du vêtement */}
      <path
        d="M24 52 C26 50 30 50 34 52 C38 54 42 56 46 56"
        stroke="hsl(0, 50%, 35%)"
        strokeWidth={strokeWidth * 1.5}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M28 52 C24 54 20 56 16 56"
        stroke="hsl(0, 50%, 35%)"
        strokeWidth={strokeWidth * 1.5}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
