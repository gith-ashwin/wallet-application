import Navbar from "@/components/Navbar";
import WalletBalance from "@/components/WalletBalance";
import AddMoney from "@/components/AddMoney";
import SendMoney from "@/components/SendMoney";
import TransactionHistory from "@/components/TransactionHistory";
import WalletStatement from "@/components/WalletStatement";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto p-8">
        <WalletBalance />

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <AddMoney />

          <SendMoney />
        </div>

        <div className="mt-8">
          <TransactionHistory />
        </div>

        <div className="mt-8">
          <WalletStatement />
        </div>
      </main>
    </>
  );
}
