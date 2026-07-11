import { NextRequest, NextResponse } from "next/server";
import db from "../../../../lib/db";

// UPDATE an application's status
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { status } = body;

  const stmt = db.prepare("UPDATE applications SET status = ? WHERE id = ?");
  const result = stmt.run(status, id);

  if (result.changes === 0) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ message: "Updated" });
}

// DELETE an application
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const stmt = db.prepare("DELETE FROM applications WHERE id = ?");
  const result = stmt.run(id);

  if (result.changes === 0) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ message: "Deleted" });
}