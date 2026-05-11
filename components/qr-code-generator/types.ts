export type QRMode = "url" | "wifi";

export type WifiEncryption = "WPA" | "WEP" | "nopass";

export interface WifiConfig {
  ssid: string;
  password: string;
  encryption: WifiEncryption;
  hidden: boolean;
}

export function buildWifiString(config: WifiConfig): string {
  const escapedSsid = escapeWifiField(config.ssid);
  const escapedPassword = escapeWifiField(config.password);
  return `WIFI:T:${config.encryption};S:${escapedSsid};P:${escapedPassword};H:${config.hidden ? "true" : "false"};;`;
}

function escapeWifiField(value: string): string {
  return value.replace(/[\\;,:""]/g, (char) => `\\${char}`);
}

export function isWifiConfigValid(config: WifiConfig): boolean {
  if (!config.ssid.trim()) return false;
  if (config.encryption !== "nopass" && !config.password.trim()) return false;
  return true;
}
