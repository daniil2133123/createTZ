import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await prisma.user.create({ 
      data: { email, password: hashedPassword } 
    });
    
    return NextResponse.json({ message: "Успех" }, { status: 201 });
  } catch (error: any) {
    console.error("🔴 ОШИБКА РЕГИСТРАЦИИ:", error.message);
    // Возвращаем настоящую ошибку, чтобы увидеть её на сайте
    return NextResponse.json({ error: error.message || "Ошибка сервера" }, { status: 500 });
  }
}