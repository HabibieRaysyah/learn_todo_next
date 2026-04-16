import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { verifyJwt } from "@/lib/jwt";
import prisma from "@/lib/prisma";

export async function POST(req) {
  try {
    // ambil value dari input
    const { title, description } = await req.json();
    // validasi , title harus diisi
    if (!title){
        return NextResponse.json(
            {message: "Judul pekerjaan harus diisi"},
            {status: 400}
        );
    }
    // ambil data  sesi login yg disimpen di cookies 
    const cookiesData = await cookies();
    // ambil tokennya , kalo gaada berarti blm login hasilkan err
    const token = cookiesData.get("token")?.value;
    if (!token) {
        return NextResponse.json(
            {message: "Unauthorized"},
            {status: 401}
        );
    }

    // mengecek apakah tokennya masih aktif blm exp , dari lib/jwt
    const payloadVerifyToken = await verifyJwt(token);
    if(!payloadVerifyToken || !payloadVerifyToken.id) {
        // .id : id user yang login 
        return NextResponse.json(
            {message : "Unauthorized"},
            {status: 401}
        )
    }

    const todo = await prisma.todo.create({
        title : title ,
        description : description,
        userId: payloadVerifyToken.id,
        status:"TODO"
    });

    // kembalikan datat dan status berhasil
    return NextResponse.json(todo, {status: 200})
  } catch (err) {
    return NextResponse.json(
      { message: "Server error", error: err.message },
      { status: 500 },
    );
  }
}
