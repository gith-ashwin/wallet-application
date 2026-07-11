import { WalletState } from "@/types/wallet";

const STORAGE_KEY = "wallet-app";

export const loadState = (): WalletState | undefined => {
  if (typeof window === "undefined") return undefined;

  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);

    if (!serializedState) return undefined;

    return JSON.parse(serializedState);
  } catch (error) {
    console.error("Failed to load wallet state:", error);
    return undefined;
  }
};

export const saveState = (state: WalletState) => {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Failed to save wallet state:", error);
  }
};