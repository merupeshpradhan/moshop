import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await prisma.$queryRaw`SELECT 1`;

    console.log("✅ Database query successfully:", result);

    return NextResponse.json(
      {
        ok: true,
        message: "Database connected successfully",
        result,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);

    return NextResponse.json(
      {
        ok: false,
        error: error.message,
      },
      { status: 500 },
    );
  }
}
