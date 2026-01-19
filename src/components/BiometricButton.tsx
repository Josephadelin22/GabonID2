import { useState } from "react";
import { Fingerprint, ScanFace, Loader2, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface BiometricButtonProps {
  onSuccess: () => void;
  type?: "fingerprint" | "face";
}

export function BiometricButton({ onSuccess, type = "fingerprint" }: BiometricButtonProps) {
  const [status, setStatus] = useState<"idle" | "scanning" | "success">("idle");

  const handleClick = () => {
    if (status !== "idle") return;
    
    setStatus("scanning");
    
    // Simulate biometric verification
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        onSuccess();
      }, 800);
    }, 2000);
  };

  const Icon = type === "fingerprint" ? Fingerprint : ScanFace;

  return (
    <button
      onClick={handleClick}
      disabled={status !== "idle"}
      className={cn(
        "relative w-28 h-28 rounded-full transition-all duration-500",
        "flex items-center justify-center",
        "bg-navy-medium border-4",
        status === "idle" && "border-gold/40 hover:border-gold hover:scale-105 cursor-pointer",
        status === "scanning" && "border-gold animate-pulse cursor-wait",
        status === "success" && "border-emerald scale-110"
      )}
    >
      {/* Outer ring animation */}
      <div className={cn(
        "absolute inset-0 rounded-full border-2 border-gold/20",
        status === "scanning" && "animate-ping"
      )} />
      
      {/* Inner content */}
      <div className="relative flex flex-col items-center gap-1">
        {status === "idle" && (
          <Icon className="w-12 h-12 text-gold" strokeWidth={1.5} />
        )}
        {status === "scanning" && (
          <div className="relative">
            <Icon className="w-12 h-12 text-gold opacity-50" strokeWidth={1.5} />
            <Loader2 className="absolute inset-0 w-12 h-12 text-gold animate-spin" />
          </div>
        )}
        {status === "success" && (
          <CheckCircle className="w-12 h-12 text-emerald" strokeWidth={1.5} />
        )}
      </div>

      {/* Scan line effect */}
      {status === "scanning" && (
        <div className="absolute inset-4 rounded-full overflow-hidden biometric-scan" />
      )}
    </button>
  );
}
