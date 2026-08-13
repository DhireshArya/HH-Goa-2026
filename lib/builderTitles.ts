const TITLE_MAPPINGS: Record<string, string[]> = {
  fullstack: ["THE PRODUCT HACKER", "THE FULL STACK WHIZ", "THE END-TO-END SHIPPER"],
  frontend: ["THE UI ALCHEMIST", "THE PIXEL ARCHITECT", "THE INTERFACE MAESTRO"],
  react: ["THE UI ALCHEMIST", "THE COMPONENT CRAFTSMAN", "THE STATE SURFER"],
  ai: ["THE MODEL ALCHEMIST", "THE PROMPT WHISPERER", "THE NEURAL ARCHITECT"],
  machine: ["THE MODEL ALCHEMIST", "THE DATA SURGEON", "THE TENSOR SURFER"],
  backend: ["THE SYSTEM BUILDER", "THE API ARCHITECT", "THE INFRASTRUCTURE NINJA"],
  systems: ["THE LOGIC ENGINEER", "THE KERNEL HACKER", "THE PERFORMANCE PURIST"],
  "c++": ["THE LOGIC ENGINEER", "THE MEMORY WHISPERER", "THE ZERO-COST NINJA"],
  rust: ["THE SAFETY ENGINEER", "THE BORROW CHECKER", "THE SYSTEMS WARRIOR"],
  data: ["THE DATA EXPLORER", "THE PIPELINE ARCHITECT", "THE INSIGHT ENGINE"],
  design: ["THE PIXEL ARCHITECT", "THE VISUAL ARTIST", "THE EXPERIENCE CRAFTSMAN"],
  devops: ["THE INFRA WIZARD", "THE PIPELINE MASTER", "THE CLOUD ARCHITECT"],
  security: ["THE DIGITAL GUARDIAN", "THE ZERO-DAY HACKER", "THE SHIELD BUILDER"],
  student: ["THE NEXT BUILDER", "THE FUTURE SHIPPER", "THE HIGH-OCTANE LEARNER"],
  mobile: ["THE POCKET ARCHITECT", "THE APP ALCHEMIST", "THE NATIVE ENGINE"],
  web3: ["THE PROTOCOL SHIPPER", "THE ON-CHAIN HACKER", "THE DECENTRALIZED WIZARD"]
};

const FALLBACK_TITLES = [
  "THE GOA VIBE SHIPPER",
  "THE TROPICAL CODE CRAFTSMAN",
  "THE FULL-POWER HACKER",
  "THE MIDNIGHT SHIPPER",
  "THE HYPER-SPEED BUILDER",
  "THE PARADISE HACKER",
  "THE PRODUCT VISIONARY",
  "THE CODE ALCHEMIST"
];

/**
 * Returns a fun Builder Title based on role string.
 * Returns empty string if role is empty.
 */
export function getBuilderTitle(role: string, shuffleIndex: number = 0): string {
  const normalizedRole = role.trim().toLowerCase();
  if (!normalizedRole) {
    return "";
  }
  
  for (const [key, titles] of Object.entries(TITLE_MAPPINGS)) {
    if (normalizedRole.includes(key)) {
      const idx = (Math.abs(shuffleIndex) + simpleHash(role)) % titles.length;
      return titles[idx];
    }
  }

  // Fallback pool for unmatched roles
  const idx = (Math.abs(shuffleIndex) + simpleHash(role)) % FALLBACK_TITLES.length;
  return FALLBACK_TITLES[idx];
}

function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}
