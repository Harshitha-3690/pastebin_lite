import { NextResponse } from "next/server";
import { db } from "@/lib/db";

type Paste = {
  id: string;
  content: string;
  ttl_seconds: number | null;
  max_views: number | null;
  created_at: string | null; // ✅ use string, not Date
};

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  try {
    const [rows] = await db.query("SELECT * FROM pastes WHERE id = ?", [id]);

    if (!Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const paste = rows[0] as Paste;

    // Current time (test-friendly)
    const testNow = req.headers.get("x-test-now-ms");
    const now =
      process.env.TEST_MODE === "1" && testNow
        ? new Date(Number(testNow))
        : new Date();

    // TTL expiry check
    if (paste.ttl_seconds !== null && paste.created_at !== null) {
      const createdAt = new Date(paste.created_at); // ✅ convert string to Date
      const expiryTime = createdAt.getTime() + paste.ttl_seconds * 1000;

      if (now.getTime() > expiryTime) {
        return NextResponse.json({ error: "Expired" }, { status: 404 });
      }
    }

    return NextResponse.json(
      {
        content: paste.content,
        expires_at:
          paste.ttl_seconds !== null && paste.created_at !== null
            ? new Date(
                new Date(paste.created_at).getTime() + paste.ttl_seconds * 1000
              )
            : null,
        max_views: paste.max_views,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error fetching paste:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}