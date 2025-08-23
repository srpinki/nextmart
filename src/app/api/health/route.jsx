
import clientPromise from "../../lib/mongodb";
import { NextResponse } from "next/server";


export const runtime = "nodejs"; 

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB || "NextMart");

    // Ping the database
    await db.command({ ping: 1 });

    return NextResponse.json({
      ok: true,
      database: db.databaseName,
      time: new Date().toISOString(),
    });
  } catch (err) {
    console.error("MongoDB connection error:", err);
    return NextResponse.json(
      { ok: false, error: err.message },
      { status: 500 }
    );
  }
}
