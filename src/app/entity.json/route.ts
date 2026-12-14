import { buildEntityJson } from "@/lib/geo-corpus";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildEntityJson(), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
