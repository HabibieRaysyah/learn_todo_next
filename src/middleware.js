import { NextResponse } from "next/server";
import { verifyJwt } from "@/lib/jwt";

export async function middleware(req) {
  // jika terdapat cookie dengan nama token, ambil valuenya
  const token = req.cookies.get("token")?.value;
  // jika tidak ada, kembalikan ke halaman login
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  // jika ada, verifikasi token JWT dan lanjutkan proses akses halaman
  try {
    await verifyJwt(token);
    return NextResponse.next();
  } catch (err) {
    // jika terjadi error di verifikasi token JWT arahkan kembali ke login
    console.log("JWT ERROR:", err.message);
    return NextResponse.redirect(new URL("/login", req.url));
  }
}
// gunakan middleware di seluruh path yang diawali dengan /todos
export const config = {
  matcher: ["/todos/:path*"],
};
