import Loading from "../../shared/components/Loading";
import StatusBadge from "./StatusBadge";
import TableActions from "./TableActions";

const Table = ({
  title,
  subtitle,
  columns,
  data,
  loading = false,
  emptyMessage = "لا توجد بيانات",
  searchPlaceholder = "بحث...",
  onSearch,
  pagination,
}) => {
  if (loading) return <Loading />;

  return (
    <div
      dir="rtl"
      className="relative flex flex-col w-full bg-white border border-[#C8D8EE] shadow-[0_2px_12px_rgba(63,94,140,0.08)] rounded-xl overflow-hidden"
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      {/* ── Header ── */}
      {(title || onSearch) && (
        <div className="w-full flex justify-between items-center px-5 py-4 border-b border-[#C8D8EE] bg-white">
          <div>
            {title && (
              <h3 className="text-lg font-bold text-[#1a2e4a]">{title}</h3>
            )}
            {subtitle && (
              <p className="text-sm text-[#7A9BBF] mt-0.5">{subtitle}</p>
            )}
          </div>

          {onSearch && (
            <div className="relative w-full max-w-xs">
              <input
                onChange={(e) => onSearch(e.target.value)}
                placeholder={searchPlaceholder}
                dir="rtl"
                className="
                  w-full pr-10 pl-4 h-10 text-sm
                  bg-[#F0F4FA] border border-[#C8D8EE] rounded-xl
                  text-[#1a2e4a] placeholder-[#7A9BBF]
                  focus:outline-none focus:border-[#3F5E8C]
                  transition-colors
                "
                style={{ fontFamily: "'Cairo', sans-serif" }}
              />
              <span className="absolute right-3 top-2.5 text-[#7A9BBF]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
            </div>
          )}
        </div>
      )}

      {/* ── Empty State ── */}
      {!data || data.length === 0 ? (
        <div className="p-12 text-center text-[#7A9BBF] text-sm">
          {emptyMessage}
        </div>
      ) : (
        <>
          {/* ── Table ── */}
          <div className="overflow-auto">
            <table className="w-full table-auto text-right">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className="px-5 py-3 border-b border-[#C8D8EE] bg-[#F0F4FA] text-right"
                    >
                      <p className="text-xs font-semibold text-[#3F5E8C] uppercase tracking-wide">
                        {col.label}
                      </p>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {data.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-[#E8EFF8] hover:bg-[#F0F4FA] transition-colors"
                  >
                    {columns.map((col) => (
                      <td key={col.key} className="px-5 py-4">
                        {col.type === "status" ? (
                          <StatusBadge value={row[col.key]} />
                        ) : col.type === "actions" ? (
                          <TableActions
                            onView={col.onView && (() => col.onView(row))}
                            onEdit={col.onEdit && (() => col.onEdit(row))}
                            onDelete={col.onDelete && (() => col.onDelete(row))}
                          />
                        ) : col.render ? (
                          col.render(row)
                        ) : (
                          <p className="text-sm text-[#1a2e4a]">
                            {row[col.key]}
                          </p>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ── Pagination ── */}
          {pagination && (
            <div className="flex justify-between items-center px-5 py-3 border-t border-[#C8D8EE] bg-white">
              <p className="text-sm text-[#7A9BBF]">
                عرض{" "}
                <span className="font-bold text-[#3F5E8C]">
                  {pagination.from}–{pagination.to}
                </span>{" "}
                من {pagination.total}
              </p>

              <div className="flex gap-1">
                <button
                  onClick={pagination.onPrev}
                  disabled={pagination.current === 1}
                  className="px-3 py-1.5 text-sm text-[#3F5E8C] border border-[#C8D8EE] rounded-lg hover:bg-[#E8EFF8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  السابق
                </button>

                {pagination.pages.map((p) => (
                  <button
                    key={p}
                    onClick={() => pagination.onPage(p)}
                    className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                      p === pagination.current
                        ? "bg-[#3F5E8C] text-white border-[#3F5E8C] font-bold"
                        : "text-[#3F5E8C] border-[#C8D8EE] hover:bg-[#E8EFF8]"
                    }`}
                  >
                    {p}
                  </button>
                ))}

                <button
                  onClick={pagination.onNext}
                  disabled={pagination.current === pagination.pages.length}
                  className="px-3 py-1.5 text-sm text-[#3F5E8C] border border-[#C8D8EE] rounded-lg hover:bg-[#E8EFF8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  التالي
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Table;