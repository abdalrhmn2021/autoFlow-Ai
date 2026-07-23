import { NextRequest, NextResponse } from "next/server";
import { flowQueue } from "@/lib/queue/client";
import { rateLimit } from "@/lib/rate-limit";
import connectToDatabase from "@/lib/db";
import Execution from "@/models/Execution";

async function enqueueExecution(flowId: string, triggerData: unknown) {
  const { success } = await rateLimit(`flow:${flowId}`, 10, 60);

  if (!success) {
    return NextResponse.json(
      { error: "Rate limit exceeded" },
      { status: 429 },
    );
  }

  await connectToDatabase();

  const execution = await Execution.create({
    flowId,
    status: "pending",
    triggerData,
    steps: [],
  });

  await flowQueue.add("execute-flow", {
    flowId,
    triggerData,
    executionId: execution._id,
  });

  return NextResponse.json({
    message: "Webhook received, execution queued",
    executionId: execution._id,
  });
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ flowId: string }> },
) {
  try {
    const { flowId } = await params;
    const body = await request.json().catch(() => ({}));

    return await enqueueExecution(flowId, body);
  } catch (error) {
    console.error("Webhook trigger failed:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ flowId: string }> },
) {
  try {
    const { flowId } = await params;
    const url = new URL(request.url);
    const queryParams = Object.fromEntries(url.searchParams.entries());

    return await enqueueExecution(flowId, queryParams);
  } catch (error) {
    console.error("Webhook trigger failed:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
