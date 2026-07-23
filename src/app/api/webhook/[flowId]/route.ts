import { NextRequest, NextResponse } from "next/server";
import { executeFlow } from "@/lib/execuiton-engine";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ flowId: string }> },
) {
  try {
    const { flowId } = await params;
    const body = await req.json().catch(() => ({}));
    const result = await executeFlow(flowId, body);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Webhook trigger failed:", error);
    return NextResponse.json(
      { error: "Flow execution failed", details: error.message },
      { status: 500 },
    );
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ flowId: string }> },
) {
  try {
    const { flowId } = await params;
    const url = new URL(req.url);
    const queryParams = Object.fromEntries(url.searchParams.entries());

    const result = await executeFlow(flowId, queryParams);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Webhook trigger failed:", error);
    return NextResponse.json(
      { error: "Flow execution failed", details: error.message },
      { status: 500 },
    );
  }
}
