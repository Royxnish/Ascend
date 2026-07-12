import { NextRequest, NextResponse } from "next/server";
import db from "../../../lib/db";

export async function GET() {
  const row = db.prepare("SELECT * FROM profile WHERE id = 1").get();
  return NextResponse.json(row);
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { name, tagline, skills, goals } = body;

  const stmt = db.prepare(
    "UPDATE profile SET name = ?, tagline = ?, skills = ?, goals = ? WHERE id = 1"
  );
  stmt.run(name, tagline, skills, goals);

  return NextResponse.json({ message: "Updated" });
}