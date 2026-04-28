import { ImageResponse } from "next/og";
import { findCardBySlug } from "@/lib/cards";

export const runtime = "nodejs";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };
export const alt = "Lumière Tarot - あなたを表す1枚";

type Params = { slug: string };

function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://lumiere-tarot.vercel.app";
}

function shouldUseStaticFallback(): boolean {
  if (process.env.VERCEL) return false;
  return process.platform === "win32";
}

function fallbackResponse(): Response {
  return Response.redirect(`${siteUrl()}/og-fallback.png`, 307);
}

export default async function Image({
  params,
}: {
  params: Promise<Params>;
}) {
  if (shouldUseStaticFallback()) return fallbackResponse();

  const { slug } = await params;
  const card = findCardBySlug(slug);
  const cardName = card ? card.nameJa : "Lumière Tarot";
  const cardImageUrl = card ? `${siteUrl()}/cards/${card.image}` : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "linear-gradient(135deg, #efe4ff 0%, #ffe4ee 50%, #ffd6a8 100%)",
          padding: "60px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {cardImageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cardImageUrl}
            alt=""
            width={300}
            height={520}
            style={{
              borderRadius: "16px",
              objectFit: "cover",
              boxShadow: "0 20px 40px rgba(120, 60, 160, 0.25)",
            }}
          />
        )}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            marginLeft: cardImageUrl ? "60px" : "0",
            flex: 1,
            color: "#3c1d5a",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div
              style={{
                fontSize: "32px",
                color: "#7a4fa8",
                display: "flex",
              }}
            >
              あなたを表す1枚は
            </div>
            <div
              style={{
                fontSize: "84px",
                fontWeight: 600,
                color: "#b8853a",
                display: "flex",
              }}
            >
              {cardName}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              fontSize: "26px",
              color: "#5a3d7a",
            }}
          >
            <div>✦ あなたを表す1枚診断</div>
            <div style={{ fontSize: "20px", color: "#9a7ab8" }}>
              {siteUrl().replace(/^https?:\/\//, "")}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
