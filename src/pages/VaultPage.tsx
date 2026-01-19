import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DocumentCard } from "@/components/DocumentCard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowLeft, Plus, Search, Filter, Link2, CheckCircle2, QrCode, X } from "lucide-react";
import { Input } from "@/components/ui/input";

const mockDocuments = [
  {
    id: "1",
    title: "Carte Nationale d'Identité",
    type: "Pièce d'identité",
    issuer: "DGDI",
    date: "15/03/2024",
    verified: true,
    blockchainHash: "0x7a3b...8f2c",
  },
  {
    id: "2",
    title: "Passeport Gabonais",
    type: "Document de voyage",
    issuer: "Ministère de l'Intérieur",
    date: "22/01/2024",
    verified: true,
    blockchainHash: "0x9d4e...1a7b",
  },
  {
    id: "3",
    title: "Licence en Informatique",
    type: "Diplôme universitaire",
    issuer: "ANBG",
    date: "10/07/2023",
    verified: true,
    blockchainHash: "0x2c8f...5e9d",
  },
  {
    id: "4",
    title: "Certificat CNAMGS",
    type: "Assurance maladie",
    issuer: "CNAMGS",
    date: "01/01/2024",
    verified: true,
    blockchainHash: "0x6b1a...3c4f",
  },
];

export default function VaultPage() {
  const navigate = useNavigate();
  const [verifyDialog, setVerifyDialog] = useState<{
    open: boolean;
    document?: (typeof mockDocuments)[0];
  }>({ open: false });
  const [qrDialog, setQrDialog] = useState<{
    open: boolean;
    document?: (typeof mockDocuments)[0];
  }>({ open: false });

  const handleVerify = (doc: (typeof mockDocuments)[0]) => {
    setVerifyDialog({ open: true, document: doc });
  };

  const handleGenerateQR = (doc: (typeof mockDocuments)[0]) => {
    setQrDialog({ open: true, document: doc });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center gap-4 p-4 border-b border-border bg-card/80 backdrop-blur-sm">
        <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-lg font-serif font-bold text-foreground">Coffre-Fort</h1>
          <p className="text-xs text-muted-foreground">Documents certifiés blockchain</p>
        </div>
        <Button variant="sovereign" size="icon">
          <Plus className="w-5 h-5" />
        </Button>
      </header>

      {/* Search */}
      <div className="p-4 space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un document..."
              className="pl-10 bg-card border-border/50"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Blockchain Info Banner */}
        <div className="p-4 rounded-xl bg-emerald/10 border border-emerald/30 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald/20 flex items-center justify-center">
            <Link2 className="w-5 h-5 text-emerald" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-emerald">Tous vos documents sont sécurisés</p>
            <p className="text-xs text-emerald/70">Ancrés sur la blockchain gouvernementale</p>
          </div>
        </div>
      </div>

      {/* Documents List */}
      <div className="px-4 pb-8 space-y-3">
        {mockDocuments.map((doc, index) => (
          <div
            key={doc.id}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <DocumentCard
              {...doc}
              onVerify={() => handleVerify(doc)}
              onGenerateQR={() => handleGenerateQR(doc)}
            />
          </div>
        ))}
      </div>

      {/* Verify Dialog */}
      <Dialog open={verifyDialog.open} onOpenChange={(open) => setVerifyDialog({ open })}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-serif">
              <CheckCircle2 className="w-5 h-5 text-emerald" />
              Document Vérifié
            </DialogTitle>
          </DialogHeader>
          {verifyDialog.document && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald/10 border border-emerald/30">
                <p className="font-medium text-foreground">{verifyDialog.document.title}</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Document vérifié par <span className="text-emerald font-medium">{verifyDialog.document.issuer}</span> et ancré sur la Blockchain le {verifyDialog.document.date}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-navy-medium font-mono text-xs text-gold/80 break-all">
                Hash: {verifyDialog.document.blockchainHash}
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Ce document est authentique et n'a pas été modifié
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* QR Code Dialog */}
      <Dialog open={qrDialog.open} onOpenChange={(open) => setQrDialog({ open })}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-serif">
              <QrCode className="w-5 h-5 text-gold" />
              Vérification Tierce
            </DialogTitle>
          </DialogHeader>
          {qrDialog.document && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground text-center">
                Partagez ce QR Code pour permettre la vérification de votre document
              </p>
              
              {/* Mock QR Code */}
              <div className="flex justify-center">
                <div className="w-48 h-48 bg-foreground p-4 rounded-xl flex items-center justify-center">
                  <div className="w-full h-full bg-background rounded-lg grid grid-cols-7 grid-rows-7 gap-0.5 p-2">
                    {Array.from({ length: 49 }).map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-sm ${Math.random() > 0.5 ? "bg-foreground" : "bg-transparent"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-center space-y-1">
                <p className="font-medium text-foreground">{qrDialog.document.title}</p>
                <p className="text-xs text-muted-foreground">
                  Valide 24 heures • Usage unique
                </p>
              </div>

              <Button variant="gold" className="w-full">
                Partager le QR Code
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
