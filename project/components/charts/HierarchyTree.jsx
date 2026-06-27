import React from "react";

function calcLayout(root, depth = 0, pos = { counter: 0 }) {
  const node = { ...root, depth, children: [] };
  if (root.children && root.children.length) {
    node.children = root.children.map(c => calcLayout(c, depth + 1, pos));
    const firstX = node.children[0].x;
    const lastX = node.children[node.children.length - 1].x;
    node.x = (firstX + lastX) / 2;
  } else {
    node.x = pos.counter++;
  }
  return node;
}

function flattenTree(node, acc = []) {
  acc.push(node);
  node.children.forEach(c => flattenTree(c, acc));
  return acc;
}

/**
 * HierarchyTree — top-down tree diagram for org charts, system hierarchies, and taxonomies.
 * Accepts a recursive `root` object with `children`. SVG-based.
 */
export function HierarchyTree({
  root = null,      // { id, label, sublabel?, children?: [...] }
  nodeW = 100,
  nodeH = 44,
  hGap = 20,        // horizontal gap between leaf nodes
  vGap = 60,        // vertical gap between levels
  style,
  ...rest
}) {
  if (!root) return null;

  const tree = calcLayout(root);
  const nodes = flattenTree(tree);

  // Count leaf nodes to size width
  const leafCount = nodes.filter(n => !n.children.length).length;
  const maxDepth = Math.max(...nodes.map(n => n.depth));

  const totalW = leafCount * (nodeW + hGap) - hGap + 40;
  const totalH = (maxDepth + 1) * (nodeH + vGap) - vGap + 40;

  const px = (x) => 20 + x * (nodeW + hGap);
  const py = (d) => 20 + d * (nodeH + vGap);
  const cx = (x) => px(x) + nodeW / 2;
  const cy = (d) => py(d) + nodeH / 2;

  return (
    <div style={{ position: "relative", display: "inline-block", ...style }} {...rest}>
      <svg width={totalW} height={totalH} viewBox={`0 0 ${totalW} ${totalH}`}
        style={{ fontFamily: "var(--gs-font)", display: "block", overflow: "visible" }}>

        {/* Edges */}
        {nodes.filter(n => n.children.length).flatMap(n =>
          n.children.map((child, i) => (
            <g key={`${n.x}-${child.x}`}>
              <line
                x1={cx(n.x)} y1={py(n.depth) + nodeH}
                x2={cx(child.x)} y2={py(child.depth)}
                stroke="var(--gs-chart-axis)" strokeWidth={1.5}
              />
            </g>
          ))
        )}

        {/* Nodes */}
        {nodes.map((n, i) => {
          const isRoot = n.depth === 0;
          const x = px(n.x), y = py(n.depth);
          return (
            <g key={n.id || i}>
              <rect x={x} y={y} width={nodeW} height={nodeH} rx={4}
                fill={isRoot ? "var(--gs-accent-wash)" : "var(--gs-bg-card)"}
                stroke={isRoot ? "var(--gs-accent-base)" : "var(--gs-line-card)"}
                strokeWidth={isRoot ? 1.5 : 1}
              />
              <text x={x + nodeW / 2} y={y + nodeH / 2 + (n.sublabel ? -7 : 0)}
                textAnchor="middle" dominantBaseline="middle"
                fontSize={12} fontWeight={isRoot ? 700 : 400}
                fill={isRoot ? "var(--gs-accent-bright)" : "var(--gs-text-primary)"}>
                {n.label}
              </text>
              {n.sublabel && (
                <text x={x + nodeW / 2} y={y + nodeH / 2 + 9}
                  textAnchor="middle" dominantBaseline="middle"
                  fontSize={10} fill="var(--gs-chart-label)">
                  {n.sublabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
