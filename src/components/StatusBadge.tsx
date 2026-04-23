type Status = "paid" | "pending" | "draft";

export default function StatusBadge({ status }: { status: Status }) {
  const styles = {
    paid: "bg-green-100 text-green-600",
    pending: "bg-orange-100 text-orange-600",
    draft: "bg-gray-200 text-gray-600"
  };

  return (
    <div className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${styles[status]}`}>
      {status}
    </div>
  );
}