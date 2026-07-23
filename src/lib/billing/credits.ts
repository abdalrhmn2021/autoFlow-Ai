import mongoose from "mongoose";
import connectToDatabase from "@/lib/db";
import User from "@/models/User";
import CreditTransaction from "@/models/CreditTransaction";

interface DeductCreditsParams {
  userId: string;
  amount: number;
  reason: string;
  referenceType: "flow" | "node" | "execution";
  referenceId: string;
  metadata?: Record<string, unknown>;
}

type DeductCreditsResult =
  | {
      success: true;
      newBalance: number;
      transactionId: string;
    }
  | {
      success: false;
      error: string;
    };

export async function deductCredits({
  userId,
  amount,
  reason,
  referenceType,
  referenceId,
  metadata,
}: DeductCreditsParams): Promise<DeductCreditsResult> {
  if (amount <= 0) {
    return {
      success: false,
      error: "Invalid amount",
    };
  }

  await connectToDatabase();
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    // 🔒 خصم آمن (atomic)
    const user = await User.findOneAndUpdate(
      {
        _id: userId,
        credits: { $gte: amount },
      },
      {
        $inc: {
          credits: -amount,
          creditsUsed: amount,
        },
      },
      {
        new: true,
        session,
      }
    );

    // ❌ لا يوجد رصيد كافي
    if (!user) {
      await session.abortTransaction();
      return {
        success: false,
        error: "Insufficient credits",
      };
    }

    // 🧾 إنشاء transaction record
    const [transaction] = await CreditTransaction.create(
      [
        {
          userId,
          amount: -amount,
          reason,
          referenceType,
          referenceId,
          metadata,
        },
      ],
      { session }
    );

    await session.commitTransaction();

    console.log(
      `✅ Deducted ${amount} credits from ${userId} for ${reason}`
    );

    return {
      success: true,
      newBalance: user.credits,
      transactionId: transaction._id.toString(),
    };
  } catch (error: unknown) {
    try {
      await session.abortTransaction();
    } catch {}

    const message =
      error instanceof Error ? error.message : "Unknown error";

    console.error("❌ credit deduction failed:", message);

    return {
      success: false,
      error: message,
    };
  } finally {
    session.endSession();
  }
}