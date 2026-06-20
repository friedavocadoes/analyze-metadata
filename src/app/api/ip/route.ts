import { headers } from "next/headers";

export async function GET() {
  const h = await headers();

  const ip =
    h.get("x-forwarded-for") ||
    h.get("x-real-ip") ||
    "unknown";

  return Response.json({
    ip,
  });
}