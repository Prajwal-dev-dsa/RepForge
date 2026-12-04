import EmptyState from './EmptyState';

/**
 * Renders a crisp data table on md+ screens and stacks into mobile cards on < md.
 */
export default function ResponsiveTable({
  columns,
  data,
  keyExtractor,
  emptyTitle = 'No records found',
  emptyDescription = 'Try adjusting your search or filter criteria.',
  renderMobileCard,
}) {
  if (!data || data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div>
      {/* Desktop / Tablet Table */}
      <div className="hidden md:block overflow-x-auto bg-surface-container border border-outline-variant rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container-low">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-5 py-3.5 text-label-sm uppercase tracking-wider text-on-surface-variant ${
                    col.align === 'right' ? 'text-right' : 'text-left'
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {data.map((row) => (
              <tr
                key={keyExtractor(row)}
                className="hover:bg-surface-container-high/50 transition-colors"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-5 py-4 text-body-md text-on-surface ${
                      col.align === 'right' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {data.map((row) => (
          <div
            key={keyExtractor(row)}
            className="bg-surface-container border border-outline-variant rounded-xl p-4 space-y-3"
          >
            {renderMobileCard ? (
              renderMobileCard(row)
            ) : (
              columns.map((col) => (
                <div key={col.key} className="flex items-center justify-between gap-4">
                  <span className="text-label-md text-on-surface-variant">{col.header}</span>
                  <div className="text-body-md text-on-surface text-right">
                    {col.render ? col.render(row) : row[col.key]}
                  </div>
                </div>
              ))
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
