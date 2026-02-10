import Loading from "./Loading";
import StatusBadge from "./StatusBadge";
import TableActions from "./TableActions";

const Table = ({
  title,
  columns,
  data,
  loading = false,
  emptyMessage = "No data available",
}) => {
  if (loading) return <Loading />;

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col h-full">
      {title && (
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">
            {title}
          </h2>
        </div>
      )}

      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-gray-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-5 py-3 text-xs text-gray-500 uppercase text-center"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-5 py-4 text-center text-gray-700"
                  >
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
                      row[col.key]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
