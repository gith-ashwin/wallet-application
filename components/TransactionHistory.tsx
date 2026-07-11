"use client";

import { useAppSelector } from "@/store/hooks";
import { formatCurrency, formatDate } from "@/utils/format";

export default function TransactionHistory() {
  const transactions = useAppSelector(
    (state) => state.wallet.transactions
  );

  return (
    <div className="bg-white rounded-lg shadow-md border p-6">
      <h2 className="text-2xl font-semibold mb-5">
        Transaction History
      </h2>

      {transactions.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No Transactions Found
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-3 text-left">Date</th>
                <th className="border p-3 text-left">Type</th>
                <th className="border p-3 text-right">Amount</th>
                <th className="border p-3 text-left">Description</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="border p-3">
                    {formatDate(transaction.createdAt)}
                  </td>

                  <td
                    className={`border p-3 font-semibold ${
                      transaction.type === "credit"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {transaction.type.toUpperCase()}
                  </td>

                  <td className="border p-3 text-right">
                    {formatCurrency(transaction.amount)}
                  </td>

                  <td className="border p-3">
                    {transaction.description}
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