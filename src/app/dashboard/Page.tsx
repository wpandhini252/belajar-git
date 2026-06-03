import { AccountCard } from "@/components/accounts/AccountCard";

export default function DashboardPage() {
  const accounts = [
    {
      accountNumber: "1234567890",
      accountType: "Tabungan Reguler",
      balance: 12500000,
    },
    {
      accountNumber: "9876543210",
      accountType: "Tabungan Bisnis",
      balance: 8750000,
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="mb-6 text-3xl font-bold text-gray-900">
        Digital Banking Dashboard
      </h1>

      <div className="grid gap-4 md:grid-cols-2">
        {accounts.map((account) => (
          <AccountCard
            key={account.accountNumber}
            accountNumber={account.accountNumber}
            accountType={account.accountType}
            balance={account.balance}
          />
        ))}
      </div>
    </main>
  );
}