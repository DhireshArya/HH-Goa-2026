/**
 * Converts HEIC/HEIF image files to browser-compatible PNG Blob using heic2any.
 */
export async function convertHeicToPng(file: File): Promise<Blob> {
  const isHeic = file.name.toLowerCase().endsWith(".heic") || 
                 file.name.toLowerCase().endsWith(".heif") || 
                 file.type.includes("heic") || 
                 file.type.includes("heif");

  if (!isHeic) {
    return file;
  }

  try {
    const heic2any = (await import("heic2any")).default;
    const result = await heic2any({
      blob: file,
      toType: "image/png",
      quality: 0.92
    });

    if (Array.isArray(result)) {
      return result[0];
    }
    return result;
  } catch (err) {
    console.error("HEIC conversion error:", err);
    throw new Error("That image couldn't be processed. Try a JPG or PNG.");
  }
}
