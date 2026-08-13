import { generateQrDataUrl } from "./qrGenerator";

export interface CanvasRenderParams {
  photoSrc: string | null;
  photoScale: number; // e.g. 1.0 to 3.0
  photoOffsetX: number; // px offset
  photoOffsetY: number; // px offset
  name: string;
  role: string;
  stack: string;
  builderTitle: string;
  personalLine?: string;
  builderId: string;
  xHandle?: string;
  githubUsername?: string;
  publicUrl?: string;
}

/**
 * Draws the high-res 1600 x 2000 px HH Goa 2026 Builder ID card onto HTML5 Canvas.
 */
export async function renderBuilderCardToCanvas(
  canvas: HTMLCanvasElement,
  params: CanvasRenderParams
): Promise<void> {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const width = 1600;
  const height = 2000;
  canvas.width = width;
  canvas.height = height;

  // 1. BASE BACKGROUND - Deep Tropical Goa Green
  ctx.fillStyle = "#0B4B2D";
  ctx.fillRect(0, 0, width, height);

  // Subtle dark gradient vignette
  const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 400, width / 2, height / 2, 1200);
  bgGrad.addColorStop(0, "#0D5735");
  bgGrad.addColorStop(1, "#052617");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Outer Decorative Border (Double Cream & Yellow lines)
  ctx.strokeStyle = "#FAD000";
  ctx.lineWidth = 12;
  ctx.strokeRect(30, 30, width - 60, height - 60);

  ctx.strokeStyle = "#FAF6EE";
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  // 2. INNER EDITORIAL CARD CONTAINER (Warm Editorial Cream)
  const cardX = 70;
  const cardY = 70;
  const cardW = width - 140;
  const cardH = height - 140;
  const cardRadius = 32;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardRadius, "#FAF6EE", "#072D1C", 6);

  // Card Inner Decorative Border
  ctx.strokeStyle = "#072D1C";
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 8]);
  drawRoundedRectPath(ctx, cardX + 20, cardY + 20, cardW - 40, cardH - 40, 20);
  ctx.stroke();
  ctx.setLineDash([]);

  // 3. TOP STAMP & EMBLEMS
  // Left Postage Stamp "GOA INDIA"
  drawPostageStamp(ctx, cardX + 50, cardY + 50, 140, 110);

  // Right Circular Seal "BUILD IN GOA - SHIP FROM PARADISE"
  drawCircularSeal(ctx, cardX + cardW - 130, cardY + 110, 65);

  // Top Center Logo Badge: "HACKER HOUSE" with Devanagari "गोवा"
  drawHeaderLogoBadge(ctx, cardX + cardW / 2, cardY + 110);

  // 4. MAIN TITLE BANNER: "HACKER GOA HOUSE"
  ctx.fillStyle = "#FAD000"; // Goa Yellow
  ctx.shadowColor = "#072D1C";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 4;

  ctx.font = "900 84px 'Syne', 'Bodoni Moda', 'Playfair Display', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const titleY = cardY + 230;
  ctx.fillStyle = "#FAD000";
  // Draw "HACKER HOUSE"
  ctx.fillStyle = "#072D1C";
  ctx.fillText("HACKER               HOUSE", cardX + cardW / 2, titleY);

  // Overlaid Devanagari "गोवा" in Hot Pink Badge
  drawPinkDevanagariBadge(ctx, cardX + cardW / 2, titleY - 5, "गोवा");

  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;

  // Subhead Tagline
  ctx.font = "bold 26px 'Space Grotesk', sans-serif";
  ctx.fillStyle = "#072D1C";
  ctx.fillText("✦ BUILD IN GOA, SHIP FROM PARADISE ✦", cardX + cardW / 2, titleY + 60);

  // Horizontal divider
  ctx.strokeStyle = "#072D1C";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cardX + 80, titleY + 95);
  ctx.lineTo(cardX + cardW - 80, titleY + 95);
  ctx.stroke();

  // 5. MAIN CONTENT SECTION: PHOTO & DETAILS
  const mainStartY = titleY + 130;

  // PHOTO CONTAINER (Circle / Rounded Oval)
  const photoCenterX = cardX + 320;
  const photoCenterY = mainStartY + 260;
  const photoRadius = 220;

  // Photo Outer Frame Ring (Yellow & Hot Pink accents)
  ctx.beginPath();
  ctx.arc(photoCenterX, photoCenterY, photoRadius + 18, 0, Math.PI * 2);
  ctx.fillStyle = "#FAD000";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(photoCenterX, photoCenterY, photoRadius + 10, 0, Math.PI * 2);
  ctx.fillStyle = "#FF007A";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(photoCenterX, photoCenterY, photoRadius + 4, 0, Math.PI * 2);
  ctx.fillStyle = "#072D1C";
  ctx.fill();

  // Clip User Photo
  ctx.save();
  ctx.beginPath();
  ctx.arc(photoCenterX, photoCenterY, photoRadius, 0, Math.PI * 2);
  ctx.clip();

  // Draw user image if available
  if (params.photoSrc) {
    try {
      const img = await loadImage(params.photoSrc);
      const scale = params.photoScale || 1.0;
      const offX = params.photoOffsetX || 0;
      const offY = params.photoOffsetY || 0;

      // Cover scaling math
      const aspect = img.width / img.height;
      let drawW = photoRadius * 2 * scale;
      let drawH = (photoRadius * 2 * scale) / aspect;
      if (drawH < photoRadius * 2 * scale) {
        drawH = photoRadius * 2 * scale;
        drawW = drawH * aspect;
      }

      const drawX = photoCenterX - drawW / 2 + offX;
      const drawY = photoCenterY - drawH / 2 + offY;

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    } catch (e) {
      console.error("Canvas photo load error:", e);
      drawPhotoPlaceholder(ctx, photoCenterX, photoCenterY, photoRadius);
    }
  } else {
    drawPhotoPlaceholder(ctx, photoCenterX, photoCenterY, photoRadius);
  }
  ctx.restore();

  // Photo "BUILDER" Tag
  ctx.save();
  ctx.translate(photoCenterX - photoRadius + 10, photoCenterY + photoRadius - 40);
  ctx.rotate(-0.1);
  drawRoundedRect(ctx, 0, 0, 150, 48, 12, "#FF007A", "#072D1C", 3);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 24px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("BUILDER", 75, 24);
  ctx.restore();

  // 6. BUILDER DETAILS SECTION (Right side of Photo)
  const detailsX = cardX + 590;
  let currentY = mainStartY + 40;

  // Builder Name
  const formattedName = (params.name && params.name.trim() ? params.name.trim() : "YOUR NAME").toUpperCase();
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = params.name && params.name.trim() ? "#072D1C" : "rgba(7, 45, 28, 0.4)";
  ctx.font = "900 52px 'Space Grotesk', sans-serif";
  
  // Truncate/Wrap Name if too long
  const maxNameWidth = cardW - 650;
  ctx.fillText(truncateText(ctx, formattedName, maxNameWidth), detailsX, currentY);

  currentY += 65;

  // Role Badge
  const formattedRole = (params.role && params.role.trim() ? params.role.trim() : "YOUR ROLE").toUpperCase();
  ctx.fillStyle = params.role && params.role.trim() ? "#FF007A" : "rgba(255, 0, 122, 0.5)";
  ctx.font = "bold 26px 'Space Grotesk', sans-serif";
  ctx.fillText(`✦  ${formattedRole}  ✦`, detailsX, currentY);

  currentY += 55;

  // Dashed Separator
  ctx.strokeStyle = "#072D1C";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(detailsX, currentY);
  ctx.lineTo(cardX + cardW - 60, currentY);
  ctx.stroke();
  ctx.setLineDash([]);

  currentY += 25;

  // BUILDER CLASS Section
  ctx.fillStyle = "#072D1C";
  ctx.font = "bold 20px 'JetBrains Mono', monospace";
  ctx.fillText("🌴 BUILDER CLASS", detailsX, currentY);

  currentY += 30;

  const titleText = (params.builderTitle && params.builderTitle.trim() ? params.builderTitle.trim() : "YOUR BUILDER CLASS").toUpperCase();
  ctx.fillStyle = params.builderTitle && params.builderTitle.trim() ? "#072D1C" : "rgba(7, 45, 28, 0.4)";
  ctx.font = "900 34px 'Space Grotesk', sans-serif";
  ctx.fillText(titleText, detailsX, currentY);

  currentY += 55;

  // SKILLS / STACK Section
  ctx.fillStyle = "#072D1C";
  ctx.font = "bold 20px 'JetBrains Mono', monospace";
  ctx.fillText("💻 SKILLS / STACK", detailsX, currentY);

  currentY += 30;

  const stackText = (params.stack && params.stack.trim() ? params.stack.trim() : "YOUR SKILLS / STACK").toUpperCase();
  ctx.fillStyle = params.stack && params.stack.trim() ? "#FF007A" : "rgba(255, 0, 122, 0.5)";
  ctx.font = "bold 28px 'Space Grotesk', sans-serif";
  ctx.fillText(truncateText(ctx, stackText, maxNameWidth), detailsX, currentY);

  currentY += 55;

  // PERSONAL LINE / QUOTE (if provided)
  if (params.personalLine && params.personalLine.trim()) {
    ctx.fillStyle = "#072D1C";
    ctx.font = "bold 20px 'JetBrains Mono', monospace";
    ctx.fillText("💬 PERSONAL VIBE", detailsX, currentY);

    currentY += 30;

    const lineText = `"${params.personalLine.trim().toUpperCase()}"`;
    ctx.fillStyle = "#072D1C";
    ctx.font = "italic bold 24px 'Space Grotesk', sans-serif";
    ctx.fillText(truncateText(ctx, lineText, maxNameWidth), detailsX, currentY);
  }

  // 7. BOTTOM LANDSCAPE ARTWORK & EVENT BADGES
  const bottomY = cardY + cardH - 460;

  // Vector Goa Beach Landscape Artwork
  await drawGoaBeachVectorArtwork(ctx, cardX + 40, bottomY, cardW - 80, 260);

  // 8. FOOTER BUILDER ID & QR CODE BOX
  const footerBoxY = bottomY + 280;

  // Left Green Box: BUILDER ID & EVENT DETAILS
  const idBoxW = 420;
  const idBoxH = 130;
  const idBoxX = cardX + 60;

  drawRoundedRect(ctx, idBoxX, footerBoxY, idBoxW, idBoxH, 20, "#072D1C", "#FAD000", 3);

  ctx.fillStyle = "#FAF6EE";
  ctx.font = "bold 18px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.fillText("BUILDER ID", idBoxX + idBoxW / 2, footerBoxY + 30);

  ctx.fillStyle = "#FAD000";
  ctx.font = "900 38px 'JetBrains Mono', monospace";
  ctx.fillText(`#${params.builderId}`, idBoxX + idBoxW / 2, footerBoxY + 75);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 16px 'Space Grotesk', sans-serif";
  ctx.fillText("GOA, INDIA • 28–31 OCT 2026", idBoxX + idBoxW / 2, footerBoxY + 105);

  // Center Slogan Pillars ("BUILD", "SHIP", "REPEAT")
  drawPillarBadge(ctx, cardX + 510, footerBoxY + 5, "BUILD", "#FAD000");
  drawPillarBadge(ctx, cardX + 510, footerBoxY + 45, "SHIP", "#FF007A");
  drawPillarBadge(ctx, cardX + 510, footerBoxY + 85, "REPEAT", "#FAD000");

  // Right QR CODE Box (if applicable)
  const qrTarget = params.xHandle || params.githubUsername || params.publicUrl;
  const qrBoxX = cardX + cardW - 240;
  const qrBoxY = footerBoxY - 10;

  if (qrTarget) {
    try {
      const qrDataUrl = await generateQrDataUrl({
        xHandle: params.xHandle,
        githubUsername: params.githubUsername,
        builderUrl: params.publicUrl
      });
      if (qrDataUrl) {
        const qrImg = await loadImage(qrDataUrl);
        drawRoundedRect(ctx, qrBoxX, qrBoxY, 170, 150, 16, "#FAF6EE", "#072D1C", 3);
        ctx.drawImage(qrImg, qrBoxX + 10, qrBoxY + 10, 150, 130);

        ctx.fillStyle = "#072D1C";
        ctx.font = "italic bold 16px 'Space Grotesk', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Scan me!", qrBoxX + 85, qrBoxY + 160);
      }
    } catch (e) {
      console.warn("QR code render skip:", e);
    }
  }

  // 9. BOTTOM HASHTAG BANNER: #FRAMEINGOA
  const bannerY = cardY + cardH - 60;
  const bannerW = cardW - 300;
  const bannerX = cardX + (cardW - bannerW) / 2;

  drawRoundedRect(ctx, bannerX, bannerY, bannerW, 60, 30, "#FF007A", "#FAD000", 4);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 32px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("✦  #FRAMEINGOA  ✦", bannerX + bannerW / 2, bannerY + 30);
}

/* ==================== HELPER VECTOR ARTWORK FUNCTIONS ==================== */

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fillColor: string,
  strokeColor?: string,
  strokeWidth?: number
) {
  ctx.beginPath();
  drawRoundedRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fillColor;
  ctx.fill();
  if (strokeColor && strokeWidth) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeWidth;
    ctx.stroke();
  }
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawPhotoPlaceholder(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number
) {
  ctx.fillStyle = "#072D1C";
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  ctx.fillStyle = "#FAF6EE";
  ctx.font = "bold 64px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("🌴", cx, cy - 20);
  ctx.font = "bold 24px 'Space Grotesk', sans-serif";
  ctx.fillText("PHOTO HERE", cx, cy + 50);
}

function drawPostageStamp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  ctx.fillStyle = "#FAF6EE";
  ctx.strokeStyle = "#FF007A";
  ctx.lineWidth = 3;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);

  ctx.fillStyle = "#FF007A";
  ctx.font = "900 18px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.fillText("GOA", x + w / 2, y + 30);
  ctx.fillText("INDIA", x + w / 2, y + 50);

  // Tiny Sun vector
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 80, 16, 0, Math.PI * 2);
  ctx.fillStyle = "#FAD000";
  ctx.fill();

  ctx.restore();
}

function drawCircularSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = "#072D1C";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
  ctx.strokeStyle = "#072D1C";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#072D1C";
  ctx.font = "900 12px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("✦ BUILD IN GOA ✦", cx, cy - 20);
  ctx.font = "900 24px sans-serif";
  ctx.fillText("🌴", cx, cy + 5);
  ctx.font = "900 10px 'Space Grotesk', sans-serif";
  ctx.fillText("SHIP FROM PARADISE", cx, cy + 30);

  ctx.restore();
}

function drawHeaderLogoBadge(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number
) {
  ctx.save();
  const w = 220;
  const h = 80;
  drawRoundedRect(ctx, cx - w / 2, cy - h / 2, w, h, 16, "#072D1C", "#FAD000", 3);

  ctx.fillStyle = "#FAF6EE";
  ctx.font = "900 18px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("HACKER HOUSE", cx, cy - 14);

  ctx.fillStyle = "#FAD000";
  ctx.font = "bold 14px 'JetBrains Mono', monospace";
  ctx.fillText("GOA 2026", cx, cy + 16);

  ctx.restore();
}

function drawPinkDevanagariBadge(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  text: string
) {
  ctx.save();
  const w = 150;
  const h = 70;
  ctx.translate(cx, cy);
  ctx.rotate(-0.06);

  drawRoundedRect(ctx, -w / 2, -h / 2, w, h, 14, "#FF007A", "#FAF6EE", 3);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 44px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 2);

  ctx.restore();
}

function drawPillarBadge(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  bgColor: string
) {
  drawRoundedRect(ctx, x, y, 120, 36, 12, bgColor, "#072D1C", 2);
  ctx.fillStyle = "#072D1C";
  ctx.font = "900 18px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + 60, y + 18);
}

async function drawGoaBeachVectorArtwork(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  // Artwork background frame
  drawRoundedRect(ctx, x, y, w, h, 20, "#0B4B2D", "#072D1C", 4);
  ctx.clip();

  // Ocean Water Gradient
  const oceanGrad = ctx.createLinearGradient(x, y + h / 2, x, y + h);
  oceanGrad.addColorStop(0, "#0F623B");
  oceanGrad.addColorStop(1, "#072D1C");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(x, y + h / 2, w, h / 2);

  // Big Sunburst
  const sunCx = x + w / 2;
  const sunCy = y + h / 2 - 10;
  const sunR = 75;

  ctx.fillStyle = "#FAD000";
  ctx.beginPath();
  ctx.arc(sunCx, sunCy, sunR, 0, Math.PI * 2);
  ctx.fill();

  // Sun rays
  ctx.strokeStyle = "#FAD000";
  ctx.lineWidth = 4;
  for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 8) {
    const rx1 = sunCx + Math.cos(angle) * (sunR + 10);
    const ry1 = sunCy + Math.sin(angle) * (sunR + 10);
    const rx2 = sunCx + Math.cos(angle) * (sunR + 35);
    const ry2 = sunCy + Math.sin(angle) * (sunR + 35);
    ctx.beginPath();
    ctx.moveTo(rx1, ry1);
    ctx.lineTo(rx2, ry2);
    ctx.stroke();
  }

  // Left Palm Tree Vector Silhouette
  drawPalmTreeVector(ctx, x + 80, y + h - 20, 1.2);
  // Right Palm Tree Vector Silhouette
  drawPalmTreeVector(ctx, x + w - 80, y + h - 20, 1.2);

  // Beach Huts & Workstations (Middle)
  drawBeachHutVector(ctx, x + 240, y + h - 50);
  drawBeachHutVector(ctx, x + w - 340, y + h - 50);

  // Ocean Waves
  ctx.strokeStyle = "#FAF6EE";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 300, y + h / 2 + 50, 60, 0, Math.PI, true);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + w - 300, y + h / 2 + 70, 70, 0, Math.PI, true);
  ctx.stroke();

  ctx.restore();
}

function drawPalmTreeVector(
  ctx: CanvasRenderingContext2D,
  baseX: number,
  baseY: number,
  scale: number
) {
  ctx.save();
  ctx.translate(baseX, baseY);
  ctx.scale(scale, scale);

  // Trunk
  ctx.strokeStyle = "#FAD000";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-15, -70, -10, -140);
  ctx.stroke();

  // Leaves
  ctx.fillStyle = "#FAF6EE";
  const leafAngles = [-0.8, -0.4, 0, 0.4, 0.8, 1.2, 2.0];
  for (const a of leafAngles) {
    ctx.save();
    ctx.translate(-10, -140);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.ellipse(30, 0, 45, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawBeachHutVector(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number
) {
  ctx.save();
  // Hut Roof
  ctx.fillStyle = "#072D1C";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 50, y - 40);
  ctx.lineTo(x + 100, y);
  ctx.closePath();
  ctx.fill();

  // Roof Trim
  ctx.strokeStyle = "#FAD000";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Hut Base
  ctx.fillStyle = "#FAF6EE";
  ctx.fillRect(x + 10, y, 80, 40);
  ctx.strokeStyle = "#072D1C";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 10, y, 80, 40);

  // Sign: "COA BEACH"
  drawRoundedRect(ctx, x + 15, y - 25, 70, 20, 6, "#FF007A");
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 10px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("GOA BEACH", x + 50, y - 11);

  ctx.restore();
}

function truncateText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let truncated = text;
  while (truncated.length > 0 && ctx.measureText(truncated + "...").width > maxWidth) {
    truncated = truncated.slice(0, -1);
  }
  return truncated + "...";
}
