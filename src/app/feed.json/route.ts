import { buildFeedJson } from "@/lib/geo-corpus";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildFeedJson(), {
    headers: {
      "Content-Type": "application/feed+json; charset=utf-8",
    },
  });
}
