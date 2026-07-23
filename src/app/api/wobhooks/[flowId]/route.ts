import { NextResponse } from "next/server";
import { flowQueue } from "@/lib/queue/clint";
import connectToDatabase from "@/lib/db";
import Execution from "@/models/Execution";
import { rateLimit } from "@/lib/rate-limti";

export async function POST(
  request: Request,
  { params }: { params: { flowId: string } }
) {
  try {
    const body = await request.json();
    const flowId = params.flowId;

    const { success } = await rateLimit(`flow:${flowId}`, 10, 60);

    if (!success) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }

    await connectToDatabase();

    const execution = await Execution.create({
      flowId,
      status: "pending",
      triggerData: body,
      steps: [],
    });

    await flowQueue.add("execute-flow", {
      flowId,
      triggerData: body,
      executionId: execution._id,
    });

    return NextResponse.json({
      message: "Webhook received, execution queued",
      executionId: execution._id,
    });
  } catch (error) {
    console.error("Webhook error:", error);

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}