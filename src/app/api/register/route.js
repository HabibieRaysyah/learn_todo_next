import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const { fullName, email, password } = await req.json();
    // validasi kembali, data tidak boleh kosong
    if (!fullName || !email || !password) {
      return new Response(JSON.stringify({message: "Form tidak boleh kosong"}), {status: 400});
    }

    // cek apakah email sudah ada
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });
    if (existingUser) {
      return new Response(JSON.stringify({message: "Email sudah terdaftar"}), {status: 400});
    }

    // hash password
    const hashPassword = await bcrypt.hash(password, 10);
    // simpan user
    const user = await prisma.user.create({
      data: {
        name: fullName,
        email,
        password: hashPassword,
      }
    });
    
    return new Response(JSON.stringify({message: "Registrasi berhasil", user}), {status: 201});
  } catch (err) {
    return new Response(JSON.stringify({message: "Server error", error: err.message}), {status: 500});
  }
}
