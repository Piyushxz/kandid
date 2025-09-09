import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { leadInteractions } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const result = await db
      .select()
      .from(leadInteractions)
      .where(eq(leadInteractions.leadId, id))
      .orderBy(leadInteractions.date);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching lead interactions:", error);
    return NextResponse.json({ error: "Failed to fetch interactions" }, { status: 500 });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    const { type, description, outcome, userId } = body;

    if (!type || !description || !userId) {
      return NextResponse.json({ 
        error: "Type, description, and userId are required" 
      }, { status: 400 });
    }

    const newInteraction = {
      id: crypto.randomUUID(),
      leadId: id,
      type,
      description,
      outcome: outcome || null,
      userId,
    };

    const result = await db.insert(leadInteractions).values(newInteraction).returning();

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating interaction:", error);
    return NextResponse.json({ error: "Failed to create interaction" }, { status: 500 });
  }
}
