import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

import { PUBLIC_DATA_TAG } from "@/lib/data";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

/**
 * Clears the cached public pages after an admin change, so new products,
 * banners, blogs, etc. appear immediately instead of after the ISR interval.
 *
 * Only signed-in admins can trigger it: the bearer token is checked against
 * the backend's /auth/me before anything is cleared.
 */
export async function POST(request: Request) {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return NextResponse.json({ revalidated: false }, { status: 401 });
  }

  try {
    const me = await fetch(`${API_BASE}/auth/me`, {
      headers: { Authorization: authorization },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!me.ok) {
      return NextResponse.json({ revalidated: false }, { status: 401 });
    }
  } catch {
    return NextResponse.json({ revalidated: false }, { status: 502 });
  }

  revalidateTag(PUBLIC_DATA_TAG);
  revalidatePath("/", "layout");

  return NextResponse.json({ revalidated: true });
}
