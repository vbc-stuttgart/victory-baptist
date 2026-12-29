import { NextRequest, NextResponse } from 'next/server';
import { FASTEN_COOKIE, fastenToken, isCorrectPassword } from '@/lib/fastingAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  let password: unknown;
  const type = req.headers.get('content-type') ?? '';
  try {
    if (type.includes('application/json')) {
      const body = await req.json();
      password = body?.password;
    } else {
      const form = await req.formData();
      password = form.get('password');
    }
  } catch {
    password = undefined;
  }

  if (!isCorrectPassword(password)) {
    return NextResponse.json(
      { ok: false },
      { status: 401, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } },
    );
  }

  const res = NextResponse.json(
    { ok: true },
    { headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } },
  );
  res.cookies.set(FASTEN_COOKIE, fastenToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
