"use client";

import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import QRCode from "qrcode";

interface QRCodeDisplayProps {
  url: string;
  size?: number;
  isDark: boolean;
}

export interface QRCodeDisplayHandle {
  exportPNG: () => void;
  exportQROnly: () => void;
}

interface ThemeColors {
  background: string;
  cardBg: string;
  border: string;
  qrDark: string;
  qrLight: string;
  logoFill: string;
  logoBg: string;
  textColor: string;
}

const darkColors: ThemeColors = {
  background: "#000000",
  cardBg: "#0a0a0a",
  border: "#1a1a1a",
  qrDark: "#ffffff",
  qrLight: "#000000",
  logoFill: "#ffffff",
  logoBg: "#000000",
  textColor: "rgba(255, 255, 255, 0.6)",
};

const lightColors: ThemeColors = {
  background: "#ffffff",
  cardBg: "#fafafa",
  border: "#e0e0e0",
  qrDark: "#000000",
  qrLight: "#ffffff",
  logoFill: "#000000",
  logoBg: "#ffffff",
  textColor: "rgba(0, 0, 0, 0.6)",
};

function drawRoundedQR(
  ctx: CanvasRenderingContext2D,
  data: boolean[][],
  size: number,
  offsetX: number,
  offsetY: number,
  darkColor: string,
  lightColor: string
) {
  const moduleCount = data.length;
  const margin = 2;
  const moduleSize = size / (moduleCount + margin * 2);
  const radius = moduleSize * 0.4;

  // Fill background
  ctx.fillStyle = lightColor;
  ctx.fillRect(offsetX, offsetY, size, size);

  ctx.fillStyle = darkColor;

  for (let row = 0; row < moduleCount; row++) {
    for (let col = 0; col < moduleCount; col++) {
      if (data[row][col]) {
        const x = offsetX + (col + margin) * moduleSize;
        const y = offsetY + (row + margin) * moduleSize;

        ctx.beginPath();
        ctx.roundRect(x, y, moduleSize, moduleSize, radius);
        ctx.fill();
      }
    }
  }
}

export const QRCodeDisplay = forwardRef<QRCodeDisplayHandle, QRCodeDisplayProps>(
  function QRCodeDisplay({ url, size = 280, isDark }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const isDarkRef = useRef(isDark);

    // Keep ref in sync
    isDarkRef.current = isDark;

    useImperativeHandle(ref, () => ({
      exportPNG: () => {
        if (!canvasRef.current) return;

        const colors = isDarkRef.current ? darkColors : lightColors;
        const scale = 2;
        const padding = 32 * scale;
        const qrSize = size * scale;
        const badgeHeight = 40 * scale;
        const logoSize = 28 * scale;
        const logoPadding = 8 * scale;
        const borderRadius = 12 * scale;
        const borderWidth = 1 * scale;

        const totalWidth = qrSize + padding * 2;
        const totalHeight = qrSize + padding * 2 + badgeHeight;

        const exportCanvas = document.createElement("canvas");
        const ctx = exportCanvas.getContext("2d");
        if (!ctx) return;

        exportCanvas.width = totalWidth;
        exportCanvas.height = totalHeight;

        // Draw rounded rectangle with border (matching the on-screen card)
        ctx.fillStyle = colors.border;
        ctx.beginPath();
        ctx.roundRect(0, 0, totalWidth, totalHeight, borderRadius);
        ctx.fill();

        ctx.fillStyle = colors.cardBg;
        ctx.beginPath();
        ctx.roundRect(
          borderWidth,
          borderWidth,
          totalWidth - borderWidth * 2,
          totalHeight - borderWidth * 2,
          borderRadius - borderWidth
        );
        ctx.fill();

        // Draw QR code from existing canvas
        ctx.drawImage(canvasRef.current, padding, padding, qrSize, qrSize);

        // Draw center logo background
        const centerX = totalWidth / 2;
        const centerY = padding + qrSize / 2;
        const logoBgSize = logoSize + logoPadding * 2;

        ctx.fillStyle = colors.logoBg;
        ctx.fillRect(
          centerX - logoBgSize / 2,
          centerY - logoBgSize / 2,
          logoBgSize,
          logoBgSize
        );

        // Draw Vercel triangle logo in center
        ctx.fillStyle = colors.logoFill;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - logoSize / 2);
        ctx.lineTo(centerX + logoSize / 2, centerY + logoSize / 2 - 4 * scale);
        ctx.lineTo(centerX - logoSize / 2, centerY + logoSize / 2 - 4 * scale);
        ctx.closePath();
        ctx.fill();

        // Draw badge area
        const badgeY = padding + qrSize + 16 * scale;
        const smallLogoSize = 16 * scale;

        // Small Vercel logo
        ctx.fillStyle = colors.logoFill;
        ctx.beginPath();
        const smallLogoX = centerX - 70 * scale;
        const smallLogoY = badgeY;
        ctx.moveTo(smallLogoX, smallLogoY - smallLogoSize / 2);
        ctx.lineTo(smallLogoX + smallLogoSize / 2, smallLogoY + smallLogoSize / 2 - 3 * scale);
        ctx.lineTo(smallLogoX - smallLogoSize / 2, smallLogoY + smallLogoSize / 2 - 3 * scale);
        ctx.closePath();
        ctx.fill();

        // "POWERED BY VERCEL" text
        ctx.fillStyle = colors.textColor;
        ctx.font = `${10 * scale}px "Geist Mono", monospace`;
        ctx.letterSpacing = `${1 * scale}px`;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("POWERED BY VERCEL", smallLogoX + smallLogoSize / 2 + 8 * scale, badgeY);

        // Download
        const link = document.createElement("a");
        link.download = `vercel-qr-branded-${isDarkRef.current ? "dark" : "light"}-${Date.now()}.png`;
        link.href = exportCanvas.toDataURL("image/png");
        link.click();
      },
      exportQROnly: () => {
        if (!canvasRef.current) return;

        const colors = isDarkRef.current ? darkColors : lightColors;
        const scale = 2;
        const qrSize = size * scale;
        const logoSize = 28 * scale;
        const logoPadding = 8 * scale;

        const exportCanvas = document.createElement("canvas");
        const ctx = exportCanvas.getContext("2d");
        if (!ctx) return;

        exportCanvas.width = qrSize;
        exportCanvas.height = qrSize;

        // Draw QR code scaled up
        ctx.drawImage(canvasRef.current, 0, 0, qrSize, qrSize);

        // Draw center logo background
        const centerX = qrSize / 2;
        const centerY = qrSize / 2;
        const logoBgSize = logoSize + logoPadding * 2;

        ctx.fillStyle = colors.logoBg;
        ctx.fillRect(
          centerX - logoBgSize / 2,
          centerY - logoBgSize / 2,
          logoBgSize,
          logoBgSize
        );

        // Draw Vercel triangle logo in center
        ctx.fillStyle = colors.logoFill;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - logoSize / 2);
        ctx.lineTo(centerX + logoSize / 2, centerY + logoSize / 2 - 4 * scale);
        ctx.lineTo(centerX - logoSize / 2, centerY + logoSize / 2 - 4 * scale);
        ctx.closePath();
        ctx.fill();

        const link = document.createElement("a");
        link.download = `vercel-qr-${isDarkRef.current ? "dark" : "light"}-${Date.now()}.png`;
        link.href = exportCanvas.toDataURL("image/png");
        link.click();
      },
    }));

    useEffect(() => {
      if (!url || !canvasRef.current) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const colors = isDark ? darkColors : lightColors;

      try {
        const qr = QRCode.create(url, { errorCorrectionLevel: "H" });
        const modules = qr.modules;
        const data: boolean[][] = [];

        for (let row = 0; row < modules.size; row++) {
          data[row] = [];
          for (let col = 0; col < modules.size; col++) {
            data[row][col] = modules.get(row, col) === 1;
          }
        }

        canvas.width = size;
        canvas.height = size;

        drawRoundedQR(ctx, data, size, 0, 0, colors.qrDark, colors.qrLight);
      } catch (error) {
        console.error("QR Code generation error:", error);
      }
    }, [url, size, isDark]);

    return (
      <div
        ref={containerRef}
        className="relative flex flex-col items-center justify-center rounded-xl border border-border bg-card p-8"
      >
        <div className="relative">
          <canvas ref={canvasRef} className="rounded" />
          {/* Center logo overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`rounded p-2 ${isDark ? "bg-black" : "bg-white"}`}
            >
              <svg
                viewBox="0 0 256 222"
                width="28"
                height="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill={isDark ? "#fff" : "#000"}
                  d="m128 0 128 221.705H0z"
                />
              </svg>
            </div>
          </div>
        </div>
        {/* Branding badge */}
        <div className="mt-4 flex items-center gap-2">
          <svg
            viewBox="0 0 256 222"
            width="16"
            height="14"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path fill="currentColor" d="m128 0 128 221.705H0z" />
          </svg>
          <span className="font-mono text-xs tracking-wider text-muted-foreground">
            POWERED BY VERCEL
          </span>
        </div>
      </div>
    );
  }
);
