import { NextRequest, NextResponse } from "next/server";
import db from "../../../lib/db";

// GET all applications
export async function GET() {
  const rows = db
    .prepare("SELECT * FROM applications ORDER BY created_at DESC")
    .all();
  return NextResponse.json(rows);
}

// CREATE a new application
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { company, role, status } = body;

  if (!company || !role) {
    return NextResponse.json(
      { error: "Company and role are required" },
      { status: 400 }
    );
  }

  const stmt = db.prepare(
    "INSERT INTO applications (company, role, status) VALUES (?, ?, ?)"
  );
  const result = stmt.run(company, role, status || "Applied");

  return NextResponse.json({ id: result.lastInsertRowid }, { status: 201 });
}