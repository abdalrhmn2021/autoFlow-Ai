import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectToDatabase from "@/lib/db";
import User from "@/models/User";
import { z } from "zod";


const regstirSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(requset: Request) {
  try {
    const body = await requset.json();
    const { name, email, password } = regstirSchema.parse(body);

    await connectToDatabase();

    const exitsuser = await User.findOne({ email });

    if (exitsuser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 },
      );
    }

    const passwordHase = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: passwordHase,
    });

    return NextResponse.json(
      {
        message: "User created successfully",
        user: { id: newUser._id, name: newUser.name, email: newUser.email },
      },
      { status: 201 },
    );
  } catch (error) {
    if(error instanceof z.ZodError){
        return NextResponse.json(
            {error:error.issues[0].message},
            {status:400}
        )
    }
   console.error("Registration error:", error)
   return NextResponse.json(
    {error:"Internal Server Error"},
    {status:500}
   )
  }
}
