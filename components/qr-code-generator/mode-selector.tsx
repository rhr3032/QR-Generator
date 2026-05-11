"use client";

import React from "react"

import { Link2, Wifi } from "lucide-react";
import type { QRMode } from "./types";

interface ModeSelectorProps {
  mode: QRMode;
  onChange: (mode: QRMode) => void;
}

interface ModeOption {
  value: QRMode;
  label: string;
  icon: React.ReactNode;
}

const modes: ModeOption[] = [
  { value: "url", label: "URL", icon: <Link2 className="h-4 w-4" /> },
  { value: "wifi", label: "Wi-Fi", icon: <Wifi className="h-4 w-4" /> },
];

export function ModeSelector({ mode, onChange }: ModeSelectorProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-secondary p-1">
      {modes.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`flex items-center gap-2 rounded-md px-4 py-2 font-mono text-xs tracking-wide transition-all ${
            mode === option.value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  );
}
