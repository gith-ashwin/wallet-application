"use client";

import { useAppSelector } from "@/store/hooks";
import { formatCurrency, formatDate } from "@/utils/format";

export default function WalletStatement() {
  const transactions = useAppSelector(
    (state) => state.wallet.transactions
  );

  return (
    <div className="bg-white rounded-lg shadow-md border p-6">
      <h2 className="text-2xl font-semibold mb-5">
        Wallet Statement
      </h2>

      {transactions.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          Statement not available
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-3 text-left">Date</th>
                <th className="border p-3 text-right">Credit</th>
                <th className="border p-3 text-right">Debit</th>
                <th className="border p-3 text-right">Balance</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="border p-3">
                    {formatDate(transaction.createdAt)}
                  </td>

                  <td className="border p-3 text-right text-green-600">
                    {transaction.type === "credit"
                      ? formatCurrency(transaction.amount)
                      : "-"}
                  </td>

                  <td className="border p-3 text-right text-red-600">
                    {transaction.type === "debit"
                      ? formatCurrency(transaction.amount)
                      : "-"}
                  </td>

                  <td className="border p-3 text-right font-semibold">
                    {formatCurrency(
                      transaction.balanceAfterTransaction
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}