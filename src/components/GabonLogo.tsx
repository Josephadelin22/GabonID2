import { Shield } from "lucide-react";

interface GabonLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
}

const sizeClasses = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
  xl: "w-24 h-24",
};

const textSizeClasses = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-3xl",
  xl: "text-4xl",
};

export function GabonLogo({ size = "md", showText = true }: GabonLogoProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`relative ${sizeClasses[size]} animate-float`}>
        {/* Outer glow */}
        <div className="absolute inset-0 rounded-xl bg-gold/20 blur-xl" />
        
        {/* Shield container */}
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-gold via-gold-light to-gold-dark rounded-xl shadow-lg" />
          <Shield className="relative w-2/3 h-2/3 text-navy-deep" strokeWidth={2.5} />
        </div>
        
        {/* Blockchain nodes decoration */}
        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald border-2 border-navy-deep" />
        <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-gold-light border border-navy-deep" />
      </div>
      
      {showText && (
        <div className="flex flex-col items-center">
          <h1 className={`font-serif font-bold text-gold-gradient ${textSizeClasses[size]}`}>
            GABON ID
          </h1>
          <p className="text-xs text-muted-foreground tracking-widest uppercase">
            Identité Numérique Souveraine
          </p>
        </div>
      )}
    </div>
  );
}
