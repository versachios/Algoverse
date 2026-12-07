export function ComplexityTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto my-5 blueprint-frame rounded-md">
      <table className="w-full text-sm font-mono-tech tabular-nums border-collapse">
        <thead className="text-[11px] uppercase tracking-wider text-[var(--color-muted)] bg-[var(--color-panel-raised)] border-b border-[var(--color-hairline)]">
          <tr>
            {headers.map((h) => (
              <th key={h} className="text-left px-4 py-2.5 font-semibold whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-t border-[var(--color-hairline)]/60 hover:bg-[var(--color-panel-raised)]/50 transition-colors"
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-2.5 ${
                    j === 0 ? "text-[var(--color-text)] font-medium" : "text-[var(--color-muted)]"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
