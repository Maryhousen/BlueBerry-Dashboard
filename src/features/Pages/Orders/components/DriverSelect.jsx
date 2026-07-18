import useDrivers from "../hooks/UseDrivers";

const DriverSelect = ({ value, onChange, disabled }) => {
  const { drivers, loading } = useDrivers();

  return (
    <select
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled || loading}
      className="w-full rounded-lg px-3 py-2 text-sm outline-none bg-white border-[1.5px] border-[#C8D8EE] text-[#1a2e4a] focus:border-[#3F5E8C] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      <option value="">— بدون تعيين —</option>
      {loading ? (
        <option disabled>جاري التحميل...</option>
      ) : (
        drivers.map((driver) => (
          <option key={driver._id} value={driver._id}>
            {driver.fullName} — {driver.phone}
          </option>
        ))
      )}
    </select>
  );
};

export default DriverSelect;