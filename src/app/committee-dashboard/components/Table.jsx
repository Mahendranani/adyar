"use client";

export default function Table({ columns, data, emptyMessage = "No records found.", renderAction }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-[0_5px_15px_-5px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap min-w-max">
          <thead className="bg-[#ea580c] text-white">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className="py-4 px-6 text-sm uppercase font-bold tracking-wider">
                  {col.header}
                </th>
              ))}
              {renderAction && (
                <th className="py-4 px-6 text-sm uppercase font-bold tracking-wider text-right">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, rowIdx) => (
                <tr key={row.id || rowIdx} className="border-b border-gray-50 hover:bg-orange-50/30 transition-colors">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="py-4 px-6 font-medium text-gray-700">
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                  {renderAction && (
                    <td className="py-4 px-6 text-right">
                      {renderAction(row)}
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + (renderAction ? 1 : 0)} className="text-center py-10 text-gray-400 font-medium">
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
