import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';

// Returns a 401 response unless the request carries the admin token set in ADMIN_TOKEN.
export function requireAdmin(req: NextRequest): NextResponse | null {
  const expected = process.env.ADMIN_TOKEN;
  const given = req.headers.get('x-admin-token') ?? '';
  const ok =
    !!expected &&
    given.length === expected.length &&
    timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  return ok ? null : NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
}
