import { NextResponse } from "next/server";

/** Shopify store leads export removed. */
export async function GET() {
  return NextResponse.json(
    { error: "Shopify store leads feature has been removed." },
    { status: 410 },
  );
}
