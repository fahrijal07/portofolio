import { NextResponse } from "next/server";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Pembatas laju sederhana (5 permintaan/menit per IP). Berjalan di memori satu instance;
// untuk produksi serverless gunakan penyimpanan bersama (mis. Upstash Redis).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const bad = (detail: string, status = 400) => NextResponse.json({ detail }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return bad("Terlalu banyak permintaan. Coba lagi sebentar lagi.", 429);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return bad("Permintaan tidak valid.");
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 100) return bad("Nama wajib diisi (maksimal 100 karakter).");
  if (!emailPattern.test(email) || email.length > 254) return bad("Format email tidak valid.");
  if (message.length < 10 || message.length > 2000) return bad("Pesan harus 10–2000 karakter.");

  // Jika backend FastAPI kamu masih dipakai, set CONTACT_BACKEND_URL di .env.local.
  const backend = process.env.CONTACT_BACKEND_URL;
  if (backend) {
    try {
      const res = await fetch(backend, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
        cache: "no-store",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        return bad(typeof data.detail === "string" ? data.detail : "Data gagal dikirim.", res.status);
      }
    } catch {
      return bad("Server tujuan tidak dapat dihubungi.", 502);
    }
  } else {
    console.info("[contact]", { name, email, message });
  }

  return NextResponse.json({ ok: true });
}
