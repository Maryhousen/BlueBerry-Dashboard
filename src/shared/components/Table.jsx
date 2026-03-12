import Loading from "./Loading";
import StatusBadge from "./StatusBadge";
import TableActions from "./TableActions";

const Table = ({
  title,
  subtitle,
  columns,
  data,
  loading = false,
  emptyMessage = "No data available",
  searchPlaceholder = "Search...",
  onSearch,
  pagination,
}) => {
  if (loading) return <Loading />;

  return (
    <div className="relative flex flex-col w-full bg-white shadow-md rounded-lg overflow-hidden">
      
      {/* ===== Header ===== */}
      {(title || onSearch) && (
        <div className="w-full flex justify-between items-center px-4 py-3 border-b border-slate-200">
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-slate-800">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-slate-500 text-sm">{subtitle}</p>
            )}
          </div>

          {onSearch && (
            <div className="w-full max-w-sm min-w-[200px] relative">
              <input
                onChange={(e) => onSearch(e.target.value)}
                placeholder={searchPlaceholder}
                className="bg-white w-full pr-10 h-10 pl-3 py-2 text-sm border border-slate-200 rounded
                focus:outline-none focus:border-slate-400 hover:border-slate-400 shadow-sm"
              />
              <span className="absolute right-3 top-2.5 text-slate-500">
                🔍
              </span>
            </div>
          )}
        </div>
      )}

      {/* ===== Empty State ===== */}
      {!data || data.length === 0 ? (
        <div className="p-10 text-center text-slate-400">
          {emptyMessage}
        </div>
      ) : (
        <>
          {/* ===== Table ===== */}
          <div className="overflow-auto">
            <table className="w-full table-auto text-left">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className="p-4 border-b border-slate-200 bg-slate-50"
                    >
                      <p className="text-sm font-normal text-slate-500">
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
                    className="hover:bg-slate-50 border-b border-slate-200"
                  >
                    {columns.map((col) => (
                      <td key={col.key} className="p-4 py-5">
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
                          <p className="text-sm text-slate-700">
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

          {/* ===== Pagination ===== */}
          {pagination && (
            <div className="flex justify-between items-center px-4 py-3">
              <p className="text-sm text-slate-500">
                Showing <b>{pagination.from}-{pagination.to}</b> of {pagination.total}
              </p>

              <div className="flex space-x-1">
                <button
                  onClick={pagination.onPrev}
                  className="px-3 py-1 text-sm text-slate-500 border border-slate-200 rounded hover:bg-slate-50"
                >
                  Prev
                </button>

                {pagination.pages.map((p) => (
                  <button
                    key={p}
                    onClick={() => pagination.onPage(p)}
                    className={`px-3 py-1 text-sm rounded border
                      ${
                        p === pagination.current
                          ? "bg-slate-800 text-white border-slate-800"
                          : "text-slate-500 border-slate-200 hover:bg-slate-50"
                      }`}
                  >
                    {p}
                  </button>
                ))}

                <button
                  onClick={pagination.onNext}
                  className="px-3 py-1 text-sm text-slate-500 border border-slate-200 rounded hover:bg-slate-50"
                >
                  Next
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
