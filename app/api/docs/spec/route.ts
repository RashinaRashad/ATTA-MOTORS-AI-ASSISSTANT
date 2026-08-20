import { NextResponse } from "next/server";
import { getApiDocs } from "@/lib/swagger";

/**
 * GET /api/docs/spec
 * Returns the raw OpenAPI JSON spec — consumed by Swagger UI.
 */
export async function GET() {
  const spec = getApiDocs();
  return NextResponse.json(spec);
}
