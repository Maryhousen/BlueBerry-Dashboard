const variants = {
  blue: {
    cardBg: "bg-blue-50",
    border: "border-blue-100",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "text-blue-900",
  },
  green: {
    cardBg: "bg-green-50",
    border: "border-green-100",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    title: "text-green-900",
  },
  purple: {
    cardBg: "bg-purple-50",
    border: "border-purple-100",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    title: "text-purple-900",
  },
  red: {
    cardBg: "bg-red-50",
    border: "border-red-100",
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
    title: "text-red-900",
  },
  pink: {
    cardBg: "bg-pink-50",
    border: "border-pink-100",
    iconBg: "bg-pink-100",
    iconColor: "text-pink-600",
    title: "text-pink-900",
  },
};


const StatsCard = ({ icon, title, value, variant = "blue" }) => {
  const style = variants[variant];

  return (
    <div
      className={`${style.cardBg} ${style.border} rounded-xl border p-6 hover:shadow-md transition-shadow`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`${style.iconBg} ${style.iconColor} p-3 rounded-lg`}
        >
          {icon}
        </div>

        <div>
          <p className={`${style.title} text-sm font-semibold`}>
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
};


export default StatsCard;
