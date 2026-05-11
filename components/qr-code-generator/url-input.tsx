"use client";

import React from "react"

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link2 } from "lucide-react";

interface UrlInputProps {
  value: string;
  onChange: (value: string) => void;
  onGenerate: () => void;
  isValid: boolean;
}

export function UrlInput({ value, onChange, onGenerate, isValid }: UrlInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && isValid) {
      onGenerate();
    }
  };

  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
        <Link2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="url"
          placeholder="https://your-app.vercel.app"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="h-12 border-border bg-secondary pl-10 font-mono text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-foreground"
        />
      </div>
      <Button
        onClick={onGenerate}
        disabled={!isValid}
        className="h-12 px-8 font-sans text-sm font-medium transition-all hover:scale-[1.02] disabled:opacity-50"
      >
        Generate QR
      </Button>
    </div>
  );
}
