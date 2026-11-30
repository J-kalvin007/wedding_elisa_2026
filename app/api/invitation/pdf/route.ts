import { type NextRequest, NextResponse } from "next/server";
import { verifySignedToken } from "@/lib/server/crypto";
import { readInvitationPdf, INVITATION_PDF_NAME } from "@/lib/server/email/outbox";
import { recordDownload } from "@/lib/server/guests";

export async function GET(request: NextRequest) {
  const tokenParam = request.nextUrl.searchParams.get("token");
  let guestId: string | null = null;
  if (tokenParam) {
    const data = verifySignedToken(tokenParam);
    if (data?.startsWith("download:")) guestId = data.slice("download:".length);
  }
  const pdf = await readInvitationPdf();
  if (!pdf) return NextResponse.json({ error: "Le fichier n'est pas encore disponible." }, { status: 404 });

  await recordDownload(guestId);

  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${INVITATION_PDF_NAME}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
