import ReactSelect from "react-select";

export function Select({
  value,
  onChange,
  options,
  placeholder = "اختر...",
}) {
  const selectedOption =
    options.find(o => String(o.value) === String(value)) || null;

  return (
    <ReactSelect
      value={selectedOption}
      onChange={(option) => onChange(String(option?.value ?? ""))}
      options={options}
      placeholder={placeholder}
      isSearchable
      isClearable
      noOptionsMessage={() => "لا توجد نتائج"}
      classNamePrefix="react-select"
      styles={{
        control: (base, state) => ({
          ...base,
          borderRadius: "12px",
          minHeight: "44px",
          borderColor: state.isFocused ? "#f97316" : "#e2e8f0",
          boxShadow: state.isFocused
            ? "0 0 0 2px rgba(249,115,22,0.2)"
            : "none",
          "&:hover": { borderColor: "#f97316" },
        }),
        menu: (base) => ({
          ...base,
          borderRadius: "12px",
          overflow: "hidden",
        }),
      }}
      theme={(theme) => ({
        ...theme,
        colors: {
          ...theme.colors,
          primary: "#f97316",
          primary25: "#fff7ed",
        },
      })}
    />
  );
}