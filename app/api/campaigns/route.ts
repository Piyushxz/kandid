import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { campaigns } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const status = searchParams.get("status");

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 });
    }

    const conditions = [eq(campaigns.userId, userId)];

    if (status && status !== "all") {
      conditions.push(eq(campaigns.status, status as "Draft" | "Active" | "Paused" | "Completed"));
    }

    const result = await db.select().from(campaigns).where(and(...conditions));

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching campaigns:", error);
    return NextResponse.json({ error: "Failed to fetch campaigns" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, budget, userId } = body;

    if (!name || !userId) {
      return NextResponse.json({ error: "Name and userId are required" }, { status: 400 });
    }

    const newCampaign = {
      id: crypto.randomUUID(),
      name,
      description: description || "",
      status: "Draft" as const,
      budget: budget || 0,
      spent: 0,
      totalLeads: 0,
      successfulLeads: 0,
      responseRate: 0,
      userId,
    };

    const result = await db.insert(campaigns).values(newCampaign).returning();

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating campaign:", error);
    return NextResponse.json({ error: "Failed to create campaign" }, { status: 500 });
  }
}
