// Pure graph logic for the dependency chain: no DOM in here.

// Turns the nested prerequisite tree into layers (deepest prerequisites first) and a flat edge list.
// An edge { from, to } means "`to` depends on `from`".
export function buildLevels(currentCode, tree) {
  const graph = new Map(); // course -> the courses it depends on
  const names = new Map();

  function walk(nodes) {
    for (const node of nodes) {
      names.set(node.code, node.name || "");
      if (!graph.has(node.code)) graph.set(node.code, new Set());
      for (const child of node.children || []) graph.get(node.code).add(child.code);
      if (node.children?.length) walk(node.children);
    }
  }

  graph.set(currentCode, new Set(tree.map((node) => node.code)));
  walk(tree);

  // Kahn's algorithm: peel off courses that nothing else depends on, layer by layer.
  const inDegree = new Map([...graph.keys()].map((code) => [code, 0]));
  for (const deps of graph.values()) {
    for (const dep of deps) inDegree.set(dep, (inDegree.get(dep) || 0) + 1);
  }

  const levels = [];
  let queue = [...inDegree].filter(([, degree]) => degree === 0).map(([code]) => code);
  while (queue.length > 0) {
    levels.push(queue);
    const next = [];
    for (const code of queue) {
      for (const dep of graph.get(code) || []) {
        const degree = inDegree.get(dep) - 1;
        inDegree.set(dep, degree);
        if (degree === 0) next.push(dep);
      }
    }
    queue = next;
  }
  levels.reverse(); // deepest prerequisites at the top

  const edges = [...graph].flatMap(([code, deps]) => [...deps].map((dep) => ({ from: dep, to: code })));
  return { levels, edges, names };
}

// "Current", "Direct prereq", "2 levels deep"... for each level, top to bottom.
export function levelLabels(levelCount) {
  return Array.from({ length: levelCount }, (_, i) => {
    if (i === levelCount - 1) return "Current";
    const depth = levelCount - 1 - i;
    return depth === 1 ? "Direct prereq" : `${depth} levels deep`;
  });
}
