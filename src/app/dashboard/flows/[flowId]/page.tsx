import { auth } from "@/auth";
import FlowBuilder from "@/components/flow-builder";
import connectToDatabase from "@/lib/db";
import Flow from "@/models/Flow";
import { redirect } from "next/navigation";
import { Types } from "mongoose";

async function getFlow(flowId: string, userId: string) {
  if (
    !Types.ObjectId.isValid(flowId) ||
    !Types.ObjectId.isValid(userId)
  ) {
    return null;
  }

  await connectToDatabase();

  const flow = await Flow.findOne({
    _id: new Types.ObjectId(flowId),
    userId: new Types.ObjectId(userId),
  });

  if (!flow) return null;

  return JSON.parse(JSON.stringify(flow));
}

export default async function FlowEditorPage({
  params,
}: {
  params: Promise<{ flowId: string }>;
}) {
  const { flowId } = await params;

  const session = await auth();
  if (!session?.user || !session.user.id) {
    redirect("/login");
  }

  const flow = await getFlow(flowId, session.user.id);

  if (!flow) {
    redirect("/dashboard/flows");
  }

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {flow.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {flow.description || "No description"}
          </p>
        </div>
      </div>

      <FlowBuilder
        flowId={flow._id}
        initialNodes={flow.nodes || []}
        initialEdges={flow.edges || []}
      />
    </div>
  );
}