import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Bouclier ovale avec flèches croisées, checkmark et feuilles d'Okoumé
 * Symbole du Recensement / Check-in — Protection de l'État sur le citoyen.
 */
export function IntoreShieldIcon({ className = "w-6 h-6", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
    >
      {/* Flèches croisées derrière le bouclier */}
      {/* Flèche haut-gauche → bas-droite */}
      <line x1="10" y1="12" x2="54" y2="52" stroke="currentColor" strokeWidth={strokeWidth * 0.8} />
      {/* Pointe de flèche */}
      <path d="M10 12 L14 10 L12 14" stroke="currentColor" strokeWidth={strokeWidth * 0.7} strokeLinejoin="round" />
      <path d="M54 52 L50 54 L52 50" stroke="currentColor" strokeWidth={strokeWidth * 0.7} strokeLinejoin="round" />
      {/* Empennage */}
      <path d="M52 50 L56 52 M52 54 L56 50" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      <path d="M12 14 L8 12 M10 16 L8 14" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />

      {/* Flèche haut-droite → bas-gauche */}
      <line x1="54" y1="12" x2="10" y2="52" stroke="currentColor" strokeWidth={strokeWidth * 0.8} />
      <path d="M54 12 L50 10 L52 14" stroke="currentColor" strokeWidth={strokeWidth * 0.7} strokeLinejoin="round" />
      <path d="M10 52 L14 54 L12 50" stroke="currentColor" strokeWidth={strokeWidth * 0.7} strokeLinejoin="round" />
      <path d="M12 50 L8 52 M10 48 L8 50" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />
      <path d="M52 14 L56 12 M54 16 L56 14" stroke="currentColor" strokeWidth={strokeWidth * 0.5} />

      {/* Bouclier ovale principal */}
      <ellipse
        cx="32"
        cy="32"
        rx="14"
        ry="20"
        stroke="currentColor"
        strokeWidth={strokeWidth * 1.3}
        fill="none"
      />
      {/* Contour intérieur */}
      <ellipse
        cx="32"
        cy="32"
        rx="12"
        ry="18"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.5}
        fill="none"
      />

      {/* Bande centrale verticale avec segments */}
      <line x1="32" y1="14" x2="32" y2="50" stroke="currentColor" strokeWidth={strokeWidth * 0.8} />
      {/* Segments sur la bande */}
      <line x1="30" y1="18" x2="34" y2="18" stroke="currentColor" strokeWidth={strokeWidth * 0.6} />
      <line x1="30" y1="22" x2="34" y2="22" stroke="currentColor" strokeWidth={strokeWidth * 0.6} />
      <line x1="30" y1="42" x2="34" y2="42" stroke="currentColor" strokeWidth={strokeWidth * 0.6} />
      <line x1="30" y1="46" x2="34" y2="46" stroke="currentColor" strokeWidth={strokeWidth * 0.6} />

      {/* Motifs géométriques — triangles sur le bouclier */}
      {/* Section haut-gauche */}
      <path d="M22 22 L28 18 L28 26 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.5} fill="none" />
      {/* Section haut-droite */}
      <path d="M42 22 L36 18 L36 26 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.5} fill="none" />
      {/* Section bas-gauche */}
      <path d="M22 42 L28 38 L28 46 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.5} fill="none" />
      {/* Section bas-droite */}
      <path d="M42 42 L36 38 L36 46 Z" stroke="currentColor" strokeWidth={strokeWidth * 0.5} fill="none" />

      {/* Cercle central avec checkmark */}
      <circle cx="32" cy="32" r="5" stroke="currentColor" strokeWidth={strokeWidth} fill="none" />
      <path d="M29 32 L31 34 L35 30" stroke="currentColor" strokeWidth={strokeWidth * 0.9} strokeLinecap="round" strokeLinejoin="round" />

      {/* Feuilles d'Okoumé — en bas à droite */}
      <path
        d="M42 36 C44 34 48 32 50 30 C48 34 46 36 44 38 C46 36 50 34 52 32 C50 36 46 40 42 42"
        stroke="hsl(163, 100%, 30%)"
        strokeWidth={strokeWidth * 0.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M44 38 C46 36 50 36 52 36 C48 38 46 40 44 42"
        stroke="hsl(163, 100%, 30%)"
        strokeWidth={strokeWidth * 0.7}
        strokeLinecap="round"
        fill="none"
      />
      {/* Nervures des feuilles */}
      <path d="M43 37 L48 33" stroke="hsl(163, 100%, 30%)" strokeWidth={strokeWidth * 0.3} opacity="0.6" />
      <path d="M44 40 L50 35" stroke="hsl(163, 100%, 30%)" strokeWidth={strokeWidth * 0.3} opacity="0.6" />
    </svg>
  );
}
