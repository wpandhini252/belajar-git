type AccountCardProps = {
  accountNumber: string;
  accountType: string;
  balance: number;
};

export function AccountCard({
  accountNumber,
  accountType,
  balance,
}: AccountCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500">{accountType}</p>
      <h2 className="mt-2 text-xl font-semibold text-gray-900">
        {accountNumber}
      </h2>
      <p className="mt-4 text-2xl font-bold text-green-700">
        Rp {balance.toLocaleString("id-ID")}
      </p>
    </div>
  );
}