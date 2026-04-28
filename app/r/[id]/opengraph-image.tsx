import { ImageResponse } from "next/og";
import { ALL_CARDS } from "@/lib/cards";
import { getAnonClient, isSupabaseConfigured, type ReadingRow } from "@/lib/db";
import { isValidShortId } from "@/lib/short-id";

export const runtime = "nodejs";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };
export const alt = "Lumière Tarot - 結果";

type Params = { id: string };

function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://lumiere-tarot.vercel.app";
}

async function getReading(id: string): Promise<ReadingRow | null> {
  if (!isValidShortId(id) || !isSupabaseConfigured()) return null;
  try {
    const { data } = await getAnonClient()
      .from("readings")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    return (data as ReadingRow | null) ?? null;
  } catch {
    return null;
  }
}

// Windows ローカルだと @vercel/og 同梱フォントのパス解決が壊れて
// ERR_INVALID_URL になる既知バグがある。ローカルでは静的フォールバックに逃がす。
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

  const { id } = await params;
  const reading = await getReading(id);
  const card = reading
    ? ALL_CARDS.find((c) => c.id === reading.drawn[0]?.cardId)
    : undefined;

  const cardName = card ? card.nameJa : "Lumière Tarot";
  const orientation =
    reading?.drawn[0]?.orientation === "reversed" ? "（逆位置）" : "";
  const question = reading?.question?.slice(0, 40) ?? "";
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
            {question && (
              <div
                style={{
                  fontSize: "32px",
                  color: "#7a4fa8",
                  display: "flex",
                  flexWrap: "wrap",
                }}
              >
                「{question}」
              </div>
            )}
            <div
              style={{
                fontSize: "72px",
                fontWeight: 600,
                color: "#b8853a",
                display: "flex",
              }}
            >
              {cardName}
              {orientation}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              fontSize: "28px",
              color: "#5a3d7a",
            }}
          >
            <div>✦ Lumière Tarot</div>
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
