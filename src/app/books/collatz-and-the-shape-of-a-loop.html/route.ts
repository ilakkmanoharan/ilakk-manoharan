import { gunzipSync } from "node:zlib";
import { compressedEdition } from "./edition";

export const dynamic = "force-static";

export function GET() {
  const book = gunzipSync(Buffer.from(compressedEdition, "base64")).toString("utf8");
  return new Response(book, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
