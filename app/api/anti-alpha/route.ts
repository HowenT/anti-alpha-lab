import { buildPublicSnapshot } from "@/lib/polymarket.js";

export async function GET() {
  try {
    const snapshot = await buildPublicSnapshot();
    return Response.json(snapshot, {
      headers: { "Cache-Control": "public, max-age=300, s-maxage=600" },
    });
  } catch {
    return Response.json(
      { error: "Live public data is temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
