import React from "react";

export interface DataTableColumn {
  /** Row property key. */
  key: string;
  /** Column header label. */
  label: string;
  align?: "left" | "right" | "center";
  width?: string | number;
  /** Optional custom cell renderer: (value, row) => ReactNode. */
  render?: (value: any, row: Record<string, any>) => React.ReactNode;
}

/**
 * @startingPoint section="Data" subtitle="goalbus dark data grid" viewport="700x320"
 * Props for the goalbus data grid.
 */
export interface DataTableProps {
  columns: DataTableColumn[];
  rows: Array<Record<string, any>>;
  /** Key of a column to highlight with the teal wash. */
  selectedColumn?: string;
  style?: React.CSSProperties;
}

/** goalbus data grid — transparent rows, hairline dividers, 40px row height. */
export function DataTable(props: DataTableProps): JSX.Element;
