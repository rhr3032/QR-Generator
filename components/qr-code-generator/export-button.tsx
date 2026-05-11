"use client";

import { Button } from "@/components/ui/button";
import { Download, QrCode } from "lucide-react";

interface ExportActionsProps {
  onExportBranded: () => void;
  onExportQROnly: () => void;
}

export function ExportActions({ onExportBranded, onExportQROnly }: ExportActionsProps) {
  return (
    <div className="flex items-center gap-3">
      <Button
        onClick={onExportBranded}
        variant="outline"
        className="h-11 gap-2 border-border bg-transparent px-5 font-sans text-sm font-medium text-foreground transition-all hover:bg-secondary hover:scale-[1.02]"
      >
        <Download className="h-4 w-4" />
        Export Branded
      </Button>
      <Button
        onClick={onExportQROnly}
        variant="outline"
        className="h-11 gap-2 border-border bg-transparent px-5 font-sans text-sm font-medium text-foreground transition-all hover:bg-secondary hover:scale-[1.02]"
      >
        <QrCode className="h-4 w-4" />
        Export QR Only
      </Button>
    </div>
  );
}
