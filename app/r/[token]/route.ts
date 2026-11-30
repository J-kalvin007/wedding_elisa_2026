import { type NextRequest, NextResponse } from "next/server";
import { guestFromToken, setGuestCookie } from "@/lib/server/guest-session";

export async function GET(request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const guest = await guestFromToken(token, true);
  if (!guest) {
    return NextResponse.redirect(new URL("/invitation", request.url));
  }
  await setGuestCookie(token);
  return NextResponse.redirect(new URL("/presence", request.url));
}
