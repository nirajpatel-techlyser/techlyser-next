import { NextResponse } from "next/server";

/** Shopify store lead research removed. */
export async function GET() {
  return NextResponse.json(
    { error: "Shopify store leads feature has been removed." },
    { status: 410 },
  );
}

export async function POST() {
  return NextResponse.json(
    { error: "Shopify store leads feature has been removed." },
    { status: 410 },
  );
}
