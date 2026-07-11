import { configureStore } from "@reduxjs/toolkit";
import walletReducer from "./walletSlice";
import { saveState } from "@/utils/localStorage";

export const store = configureStore({
  reducer: {
    wallet: walletReducer,
  },
});

store.subscribe(() => {
  saveState(store.getState().wallet);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;