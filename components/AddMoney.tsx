"use client";

import { useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { addMoney } from "@/store/walletSlice";

export default function AddMoney() {
  const dispatch = useAppDispatch();

  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const value = Number(amount);

    if (!value || value <= 0) {
      alert("Enter a valid amount");
      return;
    }

    dispatch(addMoney(value));

    setAmount("");
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 border">
      <h2 className="text-xl font-semibold mb-5">
        Add Money
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border rounded-lg w-full p-3 mb-4"
        />

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white rounded-lg py-3"
        >
          Add Money
        </button>
      </form>
    </div>
  );
}