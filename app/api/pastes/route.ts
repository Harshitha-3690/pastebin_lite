import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const content =
      typeof body.content === "string" ? body.content.trim() : "";
    if (!content) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 });
    }

    if (content.length > 100_000) {
      return NextResponse.json({ error: "Content too large" }, { status: 413 });
    }

    const ttl_seconds =
      body.ttl_seconds !== undefined ? Number(body.ttl_seconds) : null;
    if (ttl_seconds !== null && (!Number.isInteger(ttl_seconds) || ttl_seconds <= 0)) {
      return NextResponse.json({ error: "ttl_seconds must be a positive integer" }, { status: 400 });
    }

    const max_views =
      body.max_views !== undefined ? Number(body.max_views) : null;
    if (max_views !== null && (!Number.isInteger(max_views) || max_views <= 0)) {
      return NextResponse.json({ error: "max_views must be a positive integer" }, { status: 400 });
    }

    const id = randomUUID().replace(/-/g, "");

    await db.query(
      `INSERT INTO pastes (id, content, ttl_seconds, max_views) VALUES (?, ?, ?, ?)`,
      [id, content, ttl_seconds, max_views]
    );

    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    console.error("Error creating paste:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}