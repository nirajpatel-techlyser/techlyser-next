import { NextResponse } from "next/server";

/** Shopify store leads removed. */
export async function GET() {
  return NextResponse.json(
    { error: "Shopify store leads feature has been removed." },
    { status: 410 },
  );
}

export async function PATCH() {
  return NextResponse.json(
    { error: "Shopify store leads feature has been removed." },
    { status: 410 },
  );
}

export async function DELETE() {
  return NextResponse.json(
    { error: "Shopify store leads feature has been removed." },
    { status: 410 },
  );
}
