import { NextResponse } from "next/server";
import { db } from "../../../../lib/db";

type Paste = {
  id: string;
  content: string;
  ttl_seconds: number | null;
  max_views: number | null;
  created_at: Date | string | null;
};

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> } // ✅ params is a Promise
) {
  const { id } = await context.params; // ✅ unwrap with await

  try {
    const [rows] = await db.query("SELECT * FROM pastes WHERE id = ?", [id]);

    if (!Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json({ error: "Paste not found" }, { status: 404 });
    }

    const paste = (rows as Paste[])[0];

    // TTL check
    if (paste.ttl_seconds !== null && paste.created_at !== null) {
      const createdAt = new Date(paste.created_at).getTime();
      const expiresAt = createdAt + paste.ttl_seconds * 1000;

      if (Date.now() > expiresAt) {
        return NextResponse.json({ error: "Paste expired" }, { status: 410 });
      }
    }

    // View limit check
    if (paste.max_views !== null) {
      if (paste.max_views <= 0) {
        return NextResponse.json({ error: "Paste no longer available" }, { status: 410 });
      }

      await db.query("UPDATE pastes SET max_views = max_views - 1 WHERE id = ?", [id]);
      paste.max_views -= 1;
    }

    return NextResponse.json(paste);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}