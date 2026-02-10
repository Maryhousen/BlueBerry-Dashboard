const statusVariants = {
  Pending: "bg-yellow-100 text-yellow-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
  Active: "bg-blue-100 text-blue-700",
  Inactive: "bg-gray-100 text-gray-600",
};

const StatusBadge = ({ value }) => {
  const style =
    statusVariants[value] ||
    "bg-gray-100 text-gray-600";

  return (
    <span
      className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${style}`}
    >
      {value}
    </span>
  );
};

export default StatusBadge;
