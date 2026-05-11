"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Header } from "./header";
import { UrlInput } from "./url-input";
import { WifiInput } from "./wifi-input";
import { ModeSelector } from "./mode-selector";
import { QRCodeDisplay, QRCodeDisplayHandle } from "./qr-code-display";
import { ExportActions } from "./export-button";
import { ThemeToggle } from "./theme-toggle";
import type { QRMode, WifiConfig } from "./types";
import { buildWifiString, isWifiConfigValid } from "./types";

function isValidUrl(string: string): boolean {
  try {
    const url = new URL(string);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const defaultWifiConfig: WifiConfig = {
  ssid: "",
  password: "",
  encryption: "WPA",
  hidden: false,
};

export function QRGenerator() {
  const [mode, setMode] = useState<QRMode>("url");
  const [inputUrl, setInputUrl] = useState("");
  const [wifiConfig, setWifiConfig] = useState<WifiConfig>(defaultWifiConfig);
  const [generatedData, setGeneratedData] = useState("");
  const [displayLabel, setDisplayLabel] = useState("");
  const [isDark, setIsDark] = useState(true);
  const qrCodeRef = useRef<QRCodeDisplayHandle>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("light", !isDark);
  }, [isDark]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleGenerate = useCallback(() => {
    if (mode === "url" && isValidUrl(inputUrl)) {
      setGeneratedData(inputUrl);
      setDisplayLabel(inputUrl);
    } else if (mode === "wifi" && isWifiConfigValid(wifiConfig)) {
      setGeneratedData(buildWifiString(wifiConfig));
      setDisplayLabel(`Wi-Fi: ${wifiConfig.ssid}`);
    }
  }, [mode, inputUrl, wifiConfig]);

  const handleExportBranded = useCallback(() => {
    qrCodeRef.current?.exportPNG();
  }, []);

  const handleExportQROnly = useCallback(() => {
    qrCodeRef.current?.exportQROnly();
  }, []);

  // Reset generated data when switching modes
  const handleModeChange = useCallback((newMode: QRMode) => {
    setMode(newMode);
    setGeneratedData("");
    setDisplayLabel("");
  }, []);

  const isValid = mode === "url" ? isValidUrl(inputUrl) : isWifiConfigValid(wifiConfig);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-16">
      <div className="fixed right-4 top-4">
        <ThemeToggle isDark={isDark} onToggle={handleToggleTheme} />
      </div>

      <div className="w-full max-w-lg space-y-12">
        <Header />

        <div className="space-y-8">
          <div className="flex justify-center">
            <ModeSelector mode={mode} onChange={handleModeChange} />
          </div>

          {mode === "url" ? (
            <UrlInput
              value={inputUrl}
              onChange={setInputUrl}
              onGenerate={handleGenerate}
              isValid={isValid}
            />
          ) : (
            <WifiInput
              config={wifiConfig}
              onChange={setWifiConfig}
              onGenerate={handleGenerate}
              isValid={isValid}
            />
          )}

          {generatedData && (
            <div className="flex flex-col items-center gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <QRCodeDisplay ref={qrCodeRef} url={generatedData} isDark={isDark} />
              <ExportActions onExportBranded={handleExportBranded} onExportQROnly={handleExportQROnly} />
              <p className="max-w-xs truncate text-center font-mono text-xs text-muted-foreground">
                {displayLabel}
              </p>
            </div>
          )}
        </div>

        <footer className="pt-12 text-center">
          <p className="font-mono text-xs text-muted-foreground">
            Built with{" "}
            <a
              href="https://v0.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              v0
            </a>{" "}
            &bull; Powered by{" "}
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              Vercel
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
