import React from "react";

/**
 * DataTable — goalbus data grid. Transparent rows over dark, hairline dividers, uppercase
 * muted column headers, 40px rows. Pass `columns` and `rows`; cells render their raw value
 * unless a `render` is supplied per column. See Design.md §5.6. */
export function DataTable({ columns, rows, selectedColumn, style, ...rest }) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontFamily: "var(--gs-font)",
        ...style,
      }}
      {...rest}
    >
      <thead>
        <tr>
          {columns.map((c) => (
            <th
              key={c.key}
              style={{
                textAlign: c.align || "left",
                padding: "0 16px",
                height: "34px",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "var(--gs-track-col)",
                textTransform: "uppercase",
                color: "var(--gs-text-muted)",
                borderBottom: "1px solid var(--gs-line-row)",
                background: c.key === selectedColumn ? "var(--gs-accent-wash-strong)" : "transparent",
                width: c.width,
                whiteSpace: "nowrap",
              }}
            >
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={row.id ?? i}>
            {columns.map((c) => (
              <td
                key={c.key}
                style={{
                  textAlign: c.align || "left",
                  padding: "0 16px",
                  height: "var(--gs-row-h)",
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "var(--gs-text-primary)",
                  borderBottom: "1px solid var(--gs-line-row)",
                  background: c.key === selectedColumn ? "var(--gs-accent-wash-strong)" : "transparent",
                  whiteSpace: "nowrap",
                }}
              >
                {c.render ? c.render(row[c.key], row) : row[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
