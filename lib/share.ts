/**
 * Constructs X Post intent text and URL.
 */
export function buildXShareCaption(builderId: string, publicUrl: string): string {
  return `Built in Goa. Ready to ship. 🌴⚡\n\nMy HH Goa 2026 Builder ID ${builderId} is ready.\n\n#FrameInGoa\n\n${publicUrl}`;
}

export function getXIntentUrl(caption: string): string {
  return `https://x.com/intent/post?text=${encodeURIComponent(caption)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // Fallback
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    const successful = document.execCommand("copy");
    document.body.removeChild(textArea);
    return successful;
  } catch (err) {
    console.error("Copy failed:", err);
    return false;
  }
}

export async function shareNative(file: File, title: string, text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.canShare && navigator.share) {
    try {
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title,
          text
        });
        return true;
      } else {
        await navigator.share({
          title,
          text
        });
        return true;
      }
    } catch (err) {
      // User cancelled or share failed
      console.warn("Native share cancelled or failed:", err);
    }
  }
  return false;
}
