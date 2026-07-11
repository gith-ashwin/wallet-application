"use client";

import { useAppSelector } from "@/store/hooks";
import { formatCurrency } from "@/utils/format";

export default function WalletBalance() {
  const balance = useAppSelector((state) => state.wallet.balance);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border">
      <h2 className="text-lg text-gray-600 mb-2">
        Wallet Balance
      </h2>

      <h1 className="text-4xl font-bold text-green-600">
        {formatCurrency(balance)}
      </h1>
    </div>
  );
}