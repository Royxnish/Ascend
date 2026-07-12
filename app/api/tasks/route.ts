import { NextRequest, NextResponse } from "next/server";
import db from "../../../lib/db";

export async function GET() {
  const rows = db
    .prepare("SELECT * FROM tasks ORDER BY created_at DESC")
    .all();
  return NextResponse.json(rows);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title } = body;

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const stmt = db.prepare("INSERT INTO tasks (title, completed) VALUES (?, 0)");
  const result = stmt.run(title);

  return NextResponse.json({ id: result.lastInsertRowid }, { status: 201 });
}