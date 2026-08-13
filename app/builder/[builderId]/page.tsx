import { Metadata } from "next";
import Link from "next/link";
import { getBuilderMetadata } from "@/lib/getBuilderData";
import { Palmtree, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ builderId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { builderId } = await params;
  const data = await getBuilderMetadata(builderId);

  const title = data
    ? `${data.name}'s HH Goa 2026 Builder ID (#${data.builderId})`
    : `HH Goa 2026 Builder ID #${builderId}`;

  const description = data
    ? `${data.name} (${data.role}) is building at Hacker House Goa 2026. Check out their official Builder ID!`
    : `Official Hacker House Goa 2026 Builder ID card.`;

  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "").replace(/\/$/, "") || "https://hh-goa-2026.vercel.app";
  const publicPageUrl = `${appUrl}/builder/${builderId}`;
  
  // The generated card PNG URL
  const imageUrl = data?.imageUrl || `${appUrl}/generated/${builderId}.png`;

  return {
    title,
    description,
    metadataBase: new URL(appUrl),
    openGraph: {
      title,
      description,
      url: publicPageUrl,
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1600,
          height: 2000,
          alt: title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl]
    }
  };
}

export default async function PublicBuilderPage({ params }: Props) {
  const { builderId } = await params;
  const data = await getBuilderMetadata(builderId);

  const imageUrl = data?.imageUrl || `/generated/${builderId}.png`;

  return (
    <div className="min-h-screen bg-[#0B4B2D] text-[#FAF6EE] flex flex-col justify-between">
      {/* Header */}
      <header className="bg-[#072D1C] border-b-2 border-[#FAD000] px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FAD000] text-[#072D1C] flex items-center justify-center font-bold">
              <Palmtree className="w-5 h-5" />
            </div>
            <span className="font-black text-sm sm:text-base text-[#FAD000] tracking-tight">
              HACKER HOUSE GOA 2026
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 bg-[#FAD000] hover:bg-[#ffe248] text-[#072D1C] font-black text-xs px-3 py-1.5 rounded-xl border border-[#072D1C]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF007A]" />
            <span>CREATE YOUR OWN</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 flex-1 w-full space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-block bg-[#FF007A] text-white text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            OFFICIAL BUILDER PASS
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#FAD000] font-serif uppercase">
            {data ? data.name : "GOA BUILDER"}
          </h1>
          <p className="text-sm font-mono text-[#FAF6EE]/80">
            BUILDER ID: <strong className="text-[#FAD000]">#{builderId}</strong>
          </p>
        </div>

        {/* Builder ID Card Display */}
        <div className="max-w-[420px] mx-auto bg-[#072D1C] border-4 border-[#FAD000] rounded-3xl overflow-hidden shadow-2xl">
          <img
            src={imageUrl}
            alt={`Builder ID #${builderId}`}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Builder Info Summary Card */}
        {data && (
          <div className="max-w-md mx-auto bg-[#072D1C] border-2 border-[#FAD000]/40 rounded-2xl p-5 space-y-3 font-mono text-xs">
            <div className="flex justify-between border-b border-[#FAF6EE]/20 pb-2">
              <span className="text-[#FAF6EE]/70">ROLE:</span>
              <span className="font-bold text-[#FAD000]">{data.role}</span>
            </div>
            <div className="flex justify-between border-b border-[#FAF6EE]/20 pb-2">
              <span className="text-[#FAF6EE]/70">BUILDER CLASS:</span>
              <span className="font-bold text-[#FF007A]">{data.builderTitle}</span>
            </div>
            <div className="flex justify-between border-b border-[#FAF6EE]/20 pb-2">
              <span className="text-[#FAF6EE]/70">STACK:</span>
              <span className="font-bold text-[#FAF6EE]">{data.stack}</span>
            </div>
            {data.personalLine && (
              <div className="flex justify-between">
                <span className="text-[#FAF6EE]/70">QUOTE:</span>
                <span className="font-bold italic text-[#FAD000]">"{data.personalLine}"</span>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="max-w-md mx-auto space-y-3 pt-2">
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-3 bg-[#FAD000] hover:bg-[#ffe248] text-[#072D1C] font-black text-lg py-4 px-6 rounded-2xl border-4 border-[#072D1C] shadow-[5px_5px_0px_0px_#FF007A] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all text-center"
          >
            <Sparkles className="w-6 h-6 text-[#FF007A]" />
            <span>CREATE YOUR OWN BUILDER ID</span>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#051F13] border-t-2 border-[#FAD000] py-6 px-4 text-center text-xs font-mono text-[#FAF6EE]/60">
        HACKER HOUSE GOA 2026 • #FRAMEINGOA
      </footer>
    </div>
  );
}
