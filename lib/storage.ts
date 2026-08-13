export interface BuilderMetadata {
  builderId: string;
  name: string;
  role: string;
  stack: string;
  builderTitle: string;
  personalLine?: string;
  xHandle?: string;
  githubUsername?: string;
  imageUrl: string;
  createdAt: string;
}

export interface SaveShareResponse {
  success: boolean;
  builderId: string;
  imageUrl: string;
  publicUrl: string;
  error?: string;
}

/**
 * Uploads generated card PNG and metadata to storage API route.
 */
export async function saveGeneratedCard(
  builderId: string,
  pngBlob: Blob,
  metadata: Omit<BuilderMetadata, "imageUrl" | "createdAt">
): Promise<SaveShareResponse> {
  const formData = new FormData();
  formData.append("builderId", builderId);
  formData.append("image", pngBlob, `${builderId}.png`);
  formData.append("metadata", JSON.stringify(metadata));

  try {
    const res = await fetch("/api/generate-share", {
      method: "POST",
      body: formData
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({ error: "Failed to upload Builder ID card" }));
      throw new Error(errData.error || "Failed to upload Builder ID card");
    }

    const data: SaveShareResponse = await res.json();
    return data;
  } catch (err: any) {
    console.error("Storage error:", err);
    return {
      success: false,
      builderId,
      imageUrl: "",
      publicUrl: "",
      error: err.message || "Failed to persist Builder ID card"
    };
  }
}
