import QRCode from "qrcode";

export interface QrOptions {
  xHandle?: string;
  githubUsername?: string;
  builderUrl?: string;
}

export function getQrTargetUrl(options: QrOptions): string | null {
  if (options.xHandle && options.xHandle.trim()) {
    const handle = options.xHandle.trim().replace(/^@/, "");
    return `https://x.com/${handle}`;
  }
  if (options.githubUsername && options.githubUsername.trim()) {
    const username = options.githubUsername.trim().replace(/^@/, "");
    return `https://github.com/${username}`;
  }
  if (options.builderUrl && options.builderUrl.trim()) {
    return options.builderUrl.trim();
  }
  return null;
}

/**
 * Generates a data URL for a QR code given options.
 */
export async function generateQrDataUrl(options: QrOptions): Promise<string | null> {
  const targetUrl = getQrTargetUrl(options);
  if (!targetUrl) return null;

  try {
    const dataUrl = await QRCode.toDataURL(targetUrl, {
      margin: 1,
      width: 300,
      color: {
        dark: "#072D1C", // Deep Goa Dark Green
        light: "#FAF6EE"  // Warm Cream
      }
    });
    return dataUrl;
  } catch (err) {
    console.error("QR Code generation error:", err);
    return null;
  }
}
