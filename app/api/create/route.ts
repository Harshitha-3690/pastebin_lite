// app/api/create/route.ts
import { NextResponse } from "next/server";
import { db } from "../../../lib/db";
import { nanoid } from "nanoid";

export async function POST(req: Request) {
  const body = await req.json();
  const { content, ttl_seconds, max_views } = body;

  if (!content) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }

  try {
    const id = nanoid(10);
    await db.query(
      "INSERT INTO pastes (id, content, ttl_seconds, max_views) VALUES (?, ?, ?, ?)",
      [id, content, ttl_seconds || null, max_views || null]
    );

    return NextResponse.json({ id });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}