"use client";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { sendMoney } from "@/store/walletSlice";

export default function SendMoney() {
  const dispatch = useAppDispatch();

  const balance = useAppSelector(
    (state) => state.wallet.balance
  );

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const value = Number(amount);

    if (!value || value <= 0) {
      alert("Enter valid amount");
      return;
    }

    if (value > balance) {
      alert("Insufficient Balance");
      return;
    }

    dispatch(
      sendMoney({
        amount: value,
        description: description || "Money Sent",
      })
    );

    setAmount("");
    setDescription("");
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 border">
      <h2 className="text-xl font-semibold mb-5">
        Send Money
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border rounded-lg w-full p-3 mb-4"
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border rounded-lg w-full p-3 mb-4"
        />

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white rounded-lg py-3"
        >
          Send Money
        </button>
      </form>
    </div>
  );
}