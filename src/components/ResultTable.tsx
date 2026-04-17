"use client";

interface ResultTableProps {
  columns: string[];
  values: (string | number | null)[][];
  title?: string;
  maxRows?: number;
}

export default function ResultTable({
  columns,
  values,
  title,
  maxRows,
}: ResultTableProps) {
  const displayValues = maxRows ? values.slice(0, maxRows) : values;

  if (columns.length === 0) {
    return (
      <div className="glass rounded-2xl p-6 text-center">
        <svg
          className="w-8 h-8 text-gray-700 mx-auto mb-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
        <p className="text-gray-600 text-sm">結果がありません</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden glass animate-fade-in">
      {title && (
        <div className="px-5 py-3 border-b border-white/5 flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
          <span className="text-xs text-gray-400 font-medium tracking-wide">
            {title}
          </span>
          <span className="text-[10px] text-gray-600 ml-auto font-mono">
            {values.length} rows
          </span>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              {columns.map((col, i) => (
                <th
                  key={i}
                  className="px-5 py-2.5 text-left text-[11px] text-gray-500 font-semibold uppercase tracking-wider border-b border-white/5 bg-white/[0.02]"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayValues.map((row, i) => (
              <tr
                key={i}
                className="group border-b border-white/[0.02] hover:bg-white/[0.02] transition-colors"
              >
                {row.map((val, j) => (
                  <td
                    key={j}
                    className="px-5 py-2.5 text-gray-300 font-mono text-xs"
                  >
                    {val === null ? (
                      <span className="text-gray-700 italic bg-white/[0.02] px-2 py-0.5 rounded text-[10px]">
                        NULL
                      </span>
                    ) : typeof val === "number" ? (
                      <span className="text-blue-300">{val}</span>
                    ) : (
                      <span>{String(val)}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {maxRows && values.length > maxRows && (
        <div className="px-5 py-2 border-t border-white/5 text-[10px] text-gray-600 font-mono">
          Showing {maxRows} of {values.length} rows
        </div>
      )}
    </div>
  );
}
