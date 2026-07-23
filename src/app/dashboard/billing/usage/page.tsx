import { auth } from "@/auth";
import { redirect } from "next/navigation";
import connectToDatabase from "@/lib/db";
import CreditTransaction from "@/models/CreditTransaction";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { History, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { format } from "date-fns";

async function getUsageHistory(userId: string) {
  await connectToDatabase();
  return await CreditTransaction.find({ userId })
    .sort({ createdAt: -1 })
    .limit(50);
}

export default async function UsageHistoryPage() {
  const session = await auth();
  if (!session?.user.id) redirect("/login");
  const history = await getUsageHistory(session.user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Useg Jistory</h1>
        <p className="text-muted-foreground">
          Delailed ledger of your credit consumption and purchases.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-4 h-4" />
            Recent Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {history.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No transactions
                  </TableCell>
                </TableRow>
              ) : (
                history.map((h) => (
                  <TableRow key={h}>
                    <TableCell>
                      {format(new Date(h.createdAt), "MMM D, HH:mm")}
                    </TableCell>
                    <TableCell className="font-medium">{h.reason}</TableCell>
                    <TableCell className="capitalize">
                      {h.referenceType}
                    </TableCell>
                    <TableCell
                      className={`text-right font-bold ${
                        h.amount < 0 ? "text-red-500" : "text-green-500"
                      }`}
                    >
                      <span className="flex items-center justify-center justify-end gap-1">
                        {h.amount < 0 ? (
                          <ArrowDownLeft className="h-3 w-3" />
                        ) : (
                          <ArrowUpRight className="h-3 w-3" />
                        )}
                        {Math.abs(h.amount)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
