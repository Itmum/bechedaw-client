// Every status has its own colour
const colors: Record<string, string> = {
  pending: "bg-tag",
  unpaid: "bg-tag",
  active: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  paid: "bg-green-100 text-green-800",
  confirmed: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  refunded: "bg-muted",
};

export function StatusLabel({ status }: { status: string }) {
  return (
    <span className={`rounded-md px-2 py-1 text-sm font-medium capitalize ${colors[status] ?? "bg-muted"}`}>
      {status}
    </span>
  );
}
