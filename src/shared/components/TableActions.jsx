const TableActions = ({ onView, onEdit, onDelete }) => {
  if (!onView && !onEdit && !onDelete) return null;

  return (
    <div className="flex items-center justify-center gap-2">
      {onView && (
        <button
          onClick={onView}
          className="px-2 py-1 text-xs font-medium text-slate-600 border border-slate-200 rounded
          hover:bg-slate-100 hover:text-slate-800 transition"
        >
          View
        </button>
      )}

      {onEdit && (
        <button
          onClick={onEdit}
          className="px-2 py-1 text-xs font-medium text-blue-600 border border-blue-200 rounded
          hover:bg-blue-50 transition"
        >
          Edit
        </button>
      )}

      {onDelete && (
        <button
          onClick={onDelete}
          className="px-2 py-1 text-xs font-medium text-red-600 border border-red-200 rounded
          hover:bg-red-50 transition"
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default TableActions;
