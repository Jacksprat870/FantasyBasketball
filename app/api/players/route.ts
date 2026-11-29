import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  try {
    const players = await sql(`
      SELECT id, name, position, pts, reb, ast, projected
      FROM players
      ORDER BY projected DESC
    `);
    return NextResponse.json(players);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch players" },
      { status: 500 }
    );
  }
}
