import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import fs from "fs/promises";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const builderId = (formData.get("builderId") as string || "").trim();
    const imageFile = formData.get("image") as File | null;
    const metadataStr = formData.get("metadata") as string | null;

    if (!builderId || !imageFile || !metadataStr) {
      return NextResponse.json(
        { error: "Missing required builder ID, image, or metadata" },
        { status: 400 }
      );
    }

    const sanitizedId = builderId.replace(/[^A-Za-z0-9-]/g, "");
    const rawMetadata = JSON.parse(metadataStr);

    const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "").replace(/\/$/, "") ||
      (req.headers.get("host") ? `http://${req.headers.get("host")}` : "http://localhost:3000");

    let imageUrl = "";
    let jsonUrl = "";

    // If Vercel Blob token is set, upload to Vercel Blob
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const pngBlobResult = await put(`generated/${sanitizedId}.png`, imageFile, {
        access: "public",
        contentType: "image/png"
      });
      imageUrl = pngBlobResult.url;

      const fullMetadata = {
        ...rawMetadata,
        builderId: sanitizedId,
        imageUrl,
        createdAt: new Date().toISOString()
      };

      const jsonBlobResult = await put(
        `generated/${sanitizedId}.json`,
        JSON.stringify(fullMetadata, null, 2),
        {
          access: "public",
          contentType: "application/json"
        }
      );
      jsonUrl = jsonBlobResult.url;
    } else {
      // Local development disk storage fallback
      try {
        const generatedDir = path.join(process.cwd(), "public", "generated");
        await fs.mkdir(generatedDir, { recursive: true });

        const imageBuffer = Buffer.from(await imageFile.arrayBuffer());
        const imagePath = path.join(generatedDir, `${sanitizedId}.png`);
        await fs.writeFile(imagePath, imageBuffer);

        imageUrl = `${appUrl}/generated/${sanitizedId}.png`;

        const fullMetadata = {
          ...rawMetadata,
          builderId: sanitizedId,
          imageUrl,
          createdAt: new Date().toISOString()
        };

        const jsonPath = path.join(generatedDir, `${sanitizedId}.json`);
        await fs.writeFile(jsonPath, JSON.stringify(fullMetadata, null, 2));
        jsonUrl = `${appUrl}/generated/${sanitizedId}.json`;
      } catch (fsErr) {
        console.warn("Local disk write warning (read-only filesystem):", fsErr);
        imageUrl = `${appUrl}/generated/${sanitizedId}.png`;
      }
    }

    const publicUrl = `${appUrl}/builder/${sanitizedId}`;

    return NextResponse.json({
      success: true,
      builderId: sanitizedId,
      imageUrl,
      publicUrl
    });
  } catch (err: any) {
    console.error("API /api/generate-share error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to process card storage" },
      { status: 500 }
    );
  }
}
