import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { leads } from "@/db/schema";
import { eq, and, like, or } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const campaignId = searchParams.get("campaignId");
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 });
    }

    const conditions = [eq(leads.userId, userId)];

    if (campaignId) {
      conditions.push(eq(leads.campaignId, campaignId));
    }

    if (status && status !== "all") {
      conditions.push(eq(leads.status, status as "Pending" | "Contacted" | "Responded" | "Converted"));
    }

    if (search) {
      conditions.push(
        or(
          like(leads.name, `%${search}%`),
          like(leads.email, `%${search}%`),
          like(leads.company, `%${search}%`)
        )!
      );
    }

    const query = db.select().from(leads).where(and(...conditions));

    const result = await query.limit(limit).offset(offset);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, company, position, source, campaignId, userId } = body;

    if (!name || !email || !company || !campaignId || !userId) {
      return NextResponse.json({ 
        error: "Name, email, company, campaignId, and userId are required" 
      }, { status: 400 });
    }

    const newLead = {
      id: crypto.randomUUID(),
      name,
      email,
      phone: phone || null,
      company,
      position: position || null,
      source: source || null,
      status: "Pending" as const,
      lastContactDate: null,
      campaignId,
      userId,
    };

    const result = await db.insert(leads).values(newLead).returning();

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating lead:", error);
    return NextResponse.json({ error: "Failed to create lead" }, { status: 500 });
  }
}
