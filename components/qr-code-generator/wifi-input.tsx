"use client";

import React from "react"

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Wifi } from "lucide-react";
import type { WifiConfig, WifiEncryption } from "./types";

interface WifiInputProps {
  config: WifiConfig;
  onChange: (config: WifiConfig) => void;
  onGenerate: () => void;
  isValid: boolean;
}

const encryptionOptions: { value: WifiEncryption; label: string }[] = [
  { value: "WPA", label: "WPA/WPA2" },
  { value: "WEP", label: "WEP" },
  { value: "nopass", label: "None" },
];

export function WifiInput({ config, onChange, onGenerate, isValid }: WifiInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && isValid) {
      onGenerate();
    }
  };

  const updateField = <K extends keyof WifiConfig>(key: K, value: WifiConfig[K]) => {
    onChange({ ...config, [key]: value });
  };

  return (
    <div className="flex w-full flex-col gap-4">
      {/* SSID */}
      <div className="relative">
        <Wifi className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Network name (SSID)"
          value={config.ssid}
          onChange={(e) => updateField("ssid", e.target.value)}
          onKeyDown={handleKeyDown}
          className="h-12 border-border bg-secondary pl-10 font-mono text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-foreground"
        />
      </div>

      {/* Encryption selector */}
      <div className="flex items-center gap-1 rounded-lg border border-border bg-secondary p-1">
        {encryptionOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => updateField("encryption", option.value)}
            className={`flex-1 rounded-md px-3 py-2 font-mono text-xs tracking-wide transition-all ${
              config.encryption === option.value
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Password */}
      {config.encryption !== "nopass" && (
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={config.password}
            onChange={(e) => updateField("password", e.target.value)}
            onKeyDown={handleKeyDown}
            className="h-12 border-border bg-secondary pr-12 font-mono text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-foreground"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      )}

      {/* Hidden network toggle */}
      <label className="flex cursor-pointer items-center gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={config.hidden}
          onClick={() => updateField("hidden", !config.hidden)}
          className={`relative h-6 w-11 rounded-full transition-colors ${
            config.hidden ? "bg-primary" : "bg-secondary border border-border"
          }`}
        >
          <span
            className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full transition-transform ${
              config.hidden
                ? "translate-x-5 bg-primary-foreground"
                : "translate-x-0 bg-muted-foreground"
            }`}
          />
        </button>
        <span className="font-mono text-xs tracking-wide text-muted-foreground">
          Hidden network
        </span>
      </label>

      {/* Generate button */}
      <Button
        onClick={onGenerate}
        disabled={!isValid}
        className="h-12 w-full font-sans text-sm font-medium transition-all hover:scale-[1.02] disabled:opacity-50"
      >
        Generate QR
      </Button>
    </div>
  );
}
