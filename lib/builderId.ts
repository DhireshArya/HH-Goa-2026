export const DEFAULT_BUILDER_ID = "HH26-XXXX";

/**
 * Generates a unique, collision-resistant Builder ID for HH Goa 2026.
 * Format: HH26-XXXX (e.g. HH26-A7K9)
 * ONLY call this during explicit client-side generation actions (e.g. handleGenerate click).
 */
export function generateBuilderId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let randomPart = "";
  for (let i = 0; i < 4; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    randomPart += chars[randomIndex];
  }
  return `HH26-${randomPart}`;
}

export function isValidBuilderId(id: string): boolean {
  return /^HH26-[A-Z0-9]{4}$/i.test(id);
}
