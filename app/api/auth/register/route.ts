import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { todo } from "@/db/schema";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
  try {
    const { firstName, lastName, email, password } = await request.json();

    // Validate required fields
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Insert user into your custom schema
    const newUser = await db.insert(todo).values({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      done: false, // Default value
    }).returning();

    console.log("User registered:", newUser);

    return NextResponse.json({
      success: true,
      user: {
        id: newUser[0].id,
        firstName: newUser[0].firstName,
        lastName: newUser[0].lastName,
        email: newUser[0].email,
      },
    });

  } catch (error) {
    console.error("Registration error:", error);
    
    // Handle duplicate email error
    if (error instanceof Error && error.message.includes("unique")) {
      return NextResponse.json(
        { success: false, error: "Email already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Registration failed" },
      { status: 500 }
    );
  }
}
