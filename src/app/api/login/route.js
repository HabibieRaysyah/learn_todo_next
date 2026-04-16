import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { signJwt } from "@/lib/jwt";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req) {
    try {
        const { email, password } = await req.json();
        if (!email || !password) {
        return new Response(JSON.stringify({message: "Form tidak boleh kosong"}), {status: 400});
        }

        const user = await prisma.user.findUnique({
            where: { email }
        });
        if (!user) {
            return new Response(JSON.stringify({message: "Email belum terdaftar"}), {status: 400});
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return new Response(JSON.stringify({message: "Password tidak sesuai"}), {status: 400});
        }

        const token = await signJwt({
            id: user.id,
            email: user.email,
        });

        const response = NextResponse.json({
            message: "Berhasil login",
            user: user,
        },{ status: 201 });

        response.cookies.set("token", token, {
            httpOnly: true,
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 60 * 24,
            secure: process.env.NODE_ENV === "production",
        });
        return response;
    } catch (err) {
        return NextResponse.json(
            { message: "Server error", error: err.message },
            { status: 500 }
        );
    }
}
