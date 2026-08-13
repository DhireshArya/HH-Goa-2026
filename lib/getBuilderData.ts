import { BuilderMetadata } from "./storage";
import { head } from "@vercel/blob";
import fs from "fs/promises";
import path from "path";

export async function getBuilderMetadata(builderId: string): Promise<BuilderMetadata | null> {
  const sanitizedId = builderId.replace(/[^A-Za-z0-9-]/g, "");
  if (!sanitizedId) return null;

  // 1. Try Vercel Blob if configured
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blobMeta = await head(`generated/${sanitizedId}.json`);
      if (blobMeta && blobMeta.url) {
        const res = await fetch(blobMeta.url, { cache: "no-store" });
        if (res.ok) {
          const data: BuilderMetadata = await res.json();
          return data;
        }
      }
    } catch (err) {
      // Ignore missing blob silently
    }
  }

  // 2. Fallback to local disk file in public/generated
  try {
    const filePath = path.join(process.cwd(), "public", "generated", `${sanitizedId}.json`);
    const fileContent = await fs.readFile(filePath, "utf-8");
    const data: BuilderMetadata = JSON.parse(fileContent);
    return data;
  } catch (err) {
    // Return null quietly when metadata file doesn't exist yet
    return null;
  }
}
