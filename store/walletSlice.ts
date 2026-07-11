import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WalletState } from "@/types/wallet";
import { loadState } from "@/utils/localStorage";

const initialState: WalletState =
  loadState() ?? {
    balance: 0,
    transactions: [],
  };

const walletSlice = createSlice({
  name: "wallet",

  initialState,

  reducers: {
    addMoney(state, action: PayloadAction<number>) {
      state.balance += action.payload;

      state.transactions.unshift({
        id: crypto.randomUUID(),

        amount: action.payload,

        type: "credit",

        description: "Money Added",

        balanceAfterTransaction: state.balance,

        createdAt: new Date().toISOString(),
      });
    },

    sendMoney(
      state,
      action: PayloadAction<{
        amount: number;
        description: string;
      }>
    ) {
      if (state.balance < action.payload.amount) return;

      state.balance -= action.payload.amount;

      state.transactions.unshift({
        id: crypto.randomUUID(),

        amount: action.payload.amount,

        type: "debit",

        description: action.payload.description,

        balanceAfterTransaction: state.balance,

        createdAt: new Date().toISOString(),
      });
    },
  },
});

export const { addMoney, sendMoney } = walletSlice.actions;

export default walletSlice.reducer;