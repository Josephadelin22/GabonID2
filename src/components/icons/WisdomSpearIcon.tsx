import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Lance de Sagesse flanquée de deux paniers Agaseke décorés
 * Symbole des Bourses / Études — motifs géométriques Imigongo.
 */
export function WisdomSpearIcon({ className = "w-6 h-6", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
    >
      {/* === LANCE CENTRALE === */}
      {/* Pointe de lance — forme losange allongée */}
      <path
        d="M32 2 L29 14 L32 12 L35 14 Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill="none"
      />
      {/* Nervure centrale de la pointe */}
      <line x1="32" y1="4" x2="32" y2="12" stroke="currentColor" strokeWidth={strokeWidth * 0.4} />

      {/* Hampe (manche) */}
      <line x1="32" y1="14" x2="32" y2="60" stroke="currentColor" strokeWidth={strokeWidth * 0.9} />

      {/* Motifs tressés sur la hampe */}
      <path d="M30 20 L32 18 L34 20 L32 22 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.4} opacity="0.6" />
      <path d="M30 24 L32 22 L34 24 L32 26 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.4} opacity="0.6" />
      <path d="M30 28 L32 26 L34 28 L32 30 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.4} opacity="0.6" />
      <path d="M30 32 L32 30 L34 32 L32 34 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.4} opacity="0.6" />

      {/* === PANIER GAUCHE (Agaseke) === */}
      {/* Forme du panier — pot arrondi avec col */}
      <path
        d="M8 36 L8 32 C8 30 10 28 14 28 C18 28 20 30 20 32 L20 36"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="none"
      />
      {/* Corps arrondi */}
      <path
        d="M6 36 C6 36 6 46 14 48 C22 46 22 36 22 36"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="none"
      />
      {/* Rebord haut */}
      <line x1="6" y1="36" x2="22" y2="36" stroke="currentColor" strokeWidth={strokeWidth} />

      {/* Motifs géométriques Imigongo sur le panier gauche */}
      {/* Bande de triangles */}
      <path d="M9 38 L11 36 L13 38 L11 40 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      <path d="M13 38 L15 36 L17 38 L15 40 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      <path d="M17 38 L19 36 L21 38 L19 40 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      {/* Triangles rouges / bordeaux (zone basse) */}
      <path d="M10 42 L14 40 L14 44 Z" stroke="hsl(0, 50%, 35%)" strokeWidth={strokeWidth * 0.5} fill="none" />
      <path d="M14 42 L18 40 L18 44 Z" stroke="hsl(0, 50%, 35%)" strokeWidth={strokeWidth * 0.5} fill="none" />
      {/* Losanges bas */}
      <path d="M11 44 L13 42 L15 44 L13 46 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.4} />
      <path d="M15 44 L17 42 L19 44 L17 46 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.4} />

      {/* === PANIER DROIT (Agaseke) === */}
      <path
        d="M44 36 L44 32 C44 30 46 28 50 28 C54 28 56 30 56 32 L56 36"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="none"
      />
      <path
        d="M42 36 C42 36 42 46 50 48 C58 46 58 36 58 36"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="none"
      />
      <line x1="42" y1="36" x2="58" y2="36" stroke="currentColor" strokeWidth={strokeWidth} />

      {/* Motifs géométriques Imigongo sur le panier droit */}
      <path d="M45 38 L47 36 L49 38 L47 40 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      <path d="M49 38 L51 36 L53 38 L51 40 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      <path d="M53 38 L55 36 L57 38 L55 40 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      <path d="M46 42 L50 40 L50 44 Z" stroke="hsl(0, 50%, 35%)" strokeWidth={strokeWidth * 0.5} fill="none" />
      <path d="M50 42 L54 40 L54 44 Z" stroke="hsl(0, 50%, 35%)" strokeWidth={strokeWidth * 0.5} fill="none" />
      <path d="M47 44 L49 42 L51 44 L49 46 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.4} />
      <path d="M51 44 L53 42 L55 44 L53 46 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.4} />

      {/* Base de la lance */}
      <path d="M30 58 L32 62 L34 58" stroke="currentColor" strokeWidth={strokeWidth * 0.7} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
