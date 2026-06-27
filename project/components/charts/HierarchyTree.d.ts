import React from "react";

export interface TreeNode {
  id: string | number;
  label: string;
  sublabel?: string;
  children?: TreeNode[];
}

export interface HierarchyTreeProps {
  root: TreeNode;
  nodeW?: number;
  nodeH?: number;
  hGap?: number;
  vGap?: number;
  style?: React.CSSProperties;
}

/** Top-down hierarchy / org-chart tree. Auto-calculates layout from recursive root node. */
export function HierarchyTree(props: HierarchyTreeProps): JSX.Element;
