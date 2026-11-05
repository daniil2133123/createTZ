import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";


export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await prisma.user.create({ 
      data: { email, password: hashedPassword } 
    });
    
    return NextResponse.json({ message: "Успех" }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Пользователь существует" }, { status: 400 });
  }
}