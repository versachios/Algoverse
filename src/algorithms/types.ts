/**
 * Core contract every algorithm module follows.
 *
 * An algorithm is a *generator function*: each `yield` produces an
 * immutable snapshot of state. Render components (2D or 3D) are dumb —
 * they only ever read the latest snapshot from the Player/store, they
 * never contain algorithm logic themselves. This keeps "what the
 * algorithm does" and "how it looks" fully decoupled, so the same
 * generator could power a 3D bar chart today and a 2D row view later.
 */

export type RenderMode = "3d" | "2.5d";

/** One highlighted region of the array for a given step. */
export type IndexRole =
  | "default"
  | "comparing"
  | "swapping"
  | "sorted"
  | "pointer"
  | "eliminated";

export interface IndexHighlight {
  index: number;
  role: IndexRole;
  label?: string; // e.g. "i", "j", "left", "right"
}

/** A single snapshot yielded by an algorithm generator (array-shaped data: sorts, searches). */
export interface ArrayStep {
  /** Full array state at this point in time. */
  array: number[];
  /** Which indices to highlight, and how. */
  highlights: IndexHighlight[];
  /** 1-based line number in the displayed source that this step maps to. */
  codeLine: number;
  /** Short human-readable explanation of what's happening right now. */
  explanation: string;
  /** Optional counters to surface in the instrument panel. */
  stats?: Record<string, number>;
}

/** Node role for tree-shaped algorithms (BST, AVL, Min-Heap). */
export type TreeNodeRole =
  | "idle"
  | "comparing"
  | "path"
  | "found"
  | "inserted"
  | "flagged" // e.g. marked for deletion, or an imbalanced AVL node
  | "highlight"; // e.g. rotation pivot, heap sift target

export interface TreeNodeData {
  id: string;
  value: number;
  left: string | null;
  right: string | null;
  /** Optional small caption drawn under the node (e.g. a segment-tree range "[1,4]"). */
  label?: string;
  /** Optional override for the text drawn on the node (default: String(value)). */
  text?: string;
}

/** A single snapshot for tree-shaped algorithms. Shares codeLine/explanation/stats
 *  with ArrayStep so CodePanel/StepTrace work unchanged; `highlights` stays empty
 *  since tick-coloring in StepTrace is index-based and doesn't apply here. */
export interface TreeStep {
  kind: "tree";
  nodes: Record<string, TreeNodeData>;
  rootId: string | null;
  nodeStates: Record<string, TreeNodeRole>;
  edgeHighlight?: [string, string] | null;
  highlights: IndexHighlight[]; // always [] — kept for StepTrace compatibility
  codeLine: number;
  explanation: string;
  stats?: Record<string, number>;
}

/** Cell role for grid-shaped algorithms (DP tables). */
export type GridCellRole = "idle" | "computing" | "source" | "filled";

/** A single snapshot for grid-shaped algorithms (2D DP tables). */
export interface GridStep {
  kind: "grid";
  grid: number[][];
  cellStates: Record<string, GridCellRole>; // key = `${row}-${col}`
  highlights: IndexHighlight[]; // always [] — kept for StepTrace compatibility
  codeLine: number;
  explanation: string;
  stats?: Record<string, number>;
}

/** Node role for graph-shaped algorithms (Dijkstra, BFS/DFS). */
export type GraphNodeRole = "idle" | "source" | "frontier" | "current" | "settled";

export interface GraphNodeData {
  id: string;
  label: string;
}

export interface GraphEdgeData {
  from: string;
  to: string;
  weight: number;
}

/** A single snapshot for graph algorithms. Shares codeLine/explanation/stats with
 *  the other steps; `highlights` stays [] since StepTrace tick-coloring is index-based. */
export interface GraphStep {
  kind: "graph";
  nodes: Record<string, GraphNodeData>;
  edges: GraphEdgeData[];
  /** Shortest distance found so far per node; missing/undefined = chưa thăm (∞). */
  dist: Record<string, number>;
  nodeStates: Record<string, GraphNodeRole>;
  /** Edge currently being relaxed (nới lỏng). */
  edgeHighlight?: [string, string] | null;
  /** When false, GraphScene hides the per-node numeric label (used by DSU). */
  showDist?: boolean;
  /** When false, GraphScene hides edge weight labels (BFS/DFS, DSU). */
  showWeights?: boolean;
  highlights: IndexHighlight[]; // always [] — kept for StepTrace compatibility
  codeLine: number;
  explanation: string;
  stats?: Record<string, number>;
}

/** Cell role inside a hash-table bucket chain. */
export type HashCellRole = "idle" | "current" | "inserted" | "found" | "deleted";

/** A single key (set) or key→value (map) stored in a hash bucket. */
export interface HashBucketItem {
  key: number;
  value?: number;
}

/** A snapshot for hash-table algorithms (unordered_map / unordered_set).
 *  `buckets` is the array of bucket chains; cellStates uses `${bucketIdx}:${itemIdx}` keys. */
export interface HashStep {
  kind: "hash";
  numBuckets: number;
  buckets: HashBucketItem[][];
  cellStates: Record<string, HashCellRole>;
  highlights: IndexHighlight[]; // always [] — kept for StepTrace compatibility
  codeLine: number;
  explanation: string;
  stats?: Record<string, number>;
}

/** Red-Black tree node: a binary node carrying a key (and optional value for maps). */
export interface RbtNode {
  id: string;
  key: number;
  value?: number;
  red: boolean;
  left: string | null;
  right: string | null;
}

/** Node role for balanced-tree algorithms (std::map / std::set = Red-Black tree). */
export type RbtNodeRole = "idle" | "comparing" | "inserted" | "rotating" | "found" | "removed";

export interface RbtStep {
  kind: "rbt";
  nodes: Record<string, RbtNode>;
  rootId: string | null;
  nodeStates: Record<string, RbtNodeRole>;
  edgeHighlight?: [string, string] | null;
  highlights: IndexHighlight[];
  codeLine: number;
  explanation: string;
  stats?: Record<string, number>;
}

/** A single snapshot for two-pointers-on-two-arrays patterns (e.g. merging two
 *  sorted arrays). Two independent rows, each with its own pointer highlights,
 *  plus an optional third row for a result/output array being built up. */
export interface DualArrayStep {
  kind: "dual-array";
  arrayA: number[];
  arrayB: number[];
  highlightsA: IndexHighlight[];
  highlightsB: IndexHighlight[];
  labelA?: string;
  labelB?: string;
  /** Optional output row (e.g. the merged array so far). Omit if not applicable. */
  result?: number[];
  resultLabel?: string;
  highlights: IndexHighlight[]; // always [] — kept for StepTrace compatibility
  codeLine: number;
  explanation: string;
  stats?: Record<string, number>;
}

/** Snapshot for Tower of Hanoi: three pegs, each a bottom→top list of disk sizes (1 = smallest). */
export interface HanoiStep {
  kind: "hanoi";
  numDisks: number;
  pegs: number[][];
  /** Size of the disk that was just moved (null on the first/last overview steps). */
  moved: number | null;
  /** Peg indices (0..2) of the move just made, for highlighting. */
  moveFrom: number | null;
  moveTo: number | null;
  highlights: IndexHighlight[]; // always [] — kept for StepTrace compatibility
  codeLine: number;
  explanation: string;
  stats?: Record<string, number>;
}

/** Fenwick (BIT) node role. */
export type FenwickRole = "idle" | "active" | "path";

/** Snapshot for Fenwick tree. Everything is 1-indexed in the UI; arrays are stored 0-based. */
export interface FenwickStep {
  kind: "fenwick";
  n: number;
  /** a[1..n] stored at index 0..n-1. */
  array: number[];
  /** bit[1..n] stored at index 0..n-1; null = not computed yet. */
  tree: (number | null)[];
  /** Key = BIT index 1..n. */
  nodeStates: Record<number, FenwickRole>;
  /** 1-based inclusive range of array cells covered by the active node, if any. */
  cover: [number, number] | null;
  highlights: IndexHighlight[]; // always [] — kept for StepTrace compatibility
  codeLine: number;
  explanation: string;
  stats?: Record<string, number>;
}

export type LinearStructVariant = "stack" | "queue" | "linked-list";
export type LinearNodeRole = "idle" | "active" | "inserted" | "removed" | "found";

export interface LinearStructItem {
  id: string;
  value: number;
  role: LinearNodeRole;
  pointerLabel?: string;
}

export interface LinearStructStep {
  kind: "linear-struct";
  variant: LinearStructVariant;
  items: LinearStructItem[];
  operationLabel: string;
  highlights: IndexHighlight[];
  codeLine: number;
  explanation: string;
  stats?: Record<string, number>;
}

export interface BigOCurvePoint {
  n: number;
  o1: number;
  ologn: number;
  on: number;
  onlogn: number;
  on2: number;
  o2n: number;
}

export interface BigOStep {
  kind: "big-o";
  n: number;
  maxN: number;
  activeClass: "O(1)" | "O(log n)" | "O(n)" | "O(n log n)" | "O(n²)" | "O(2ⁿ)";
  ops: {
    o1: number;
    ologn: number;
    on: number;
    onlogn: number;
    on2: number;
    o2n: number;
  };
  highlights: IndexHighlight[];
  codeLine: number;
  explanation: string;
  stats?: Record<string, number>;
}

export type AlgorithmStep =
  | ArrayStep
  | TreeStep
  | GridStep
  | GraphStep
  | HashStep
  | RbtStep
  | DualArrayStep
  | HanoiStep
  | FenwickStep
  | LinearStructStep
  | BigOStep;

/** Runtime guards — ArrayStep is the implicit default (no `kind` field) so the
 *  5 existing array algorithms never needed editing when this union was introduced. */
export function isTreeStep(step: AlgorithmStep): step is TreeStep {
  return (step as TreeStep).kind === "tree";
}
export function isDualArrayStep(step: AlgorithmStep): step is DualArrayStep {
  return (step as DualArrayStep).kind === "dual-array";
}
export function isGridStep(step: AlgorithmStep): step is GridStep {
  return (step as GridStep).kind === "grid";
}
export function isGraphStep(step: AlgorithmStep): step is GraphStep {
  return (step as GraphStep).kind === "graph";
}
export function isHashStep(step: AlgorithmStep): step is HashStep {
  return (step as HashStep).kind === "hash";
}
export function isRbtStep(step: AlgorithmStep): step is RbtStep {
  return (step as RbtStep).kind === "rbt";
}
export function isHanoiStep(step: AlgorithmStep): step is HanoiStep {
  return (step as HanoiStep).kind === "hanoi";
}
export function isFenwickStep(step: AlgorithmStep): step is FenwickStep {
  return (step as FenwickStep).kind === "fenwick";
}
export function isLinearStructStep(step: AlgorithmStep): step is LinearStructStep {
  return (step as LinearStructStep).kind === "linear-struct";
}
export function isBigOStep(step: AlgorithmStep): step is BigOStep {
  return (step as BigOStep).kind === "big-o";
}

/** Small helper for tree/graph steps: non-idle nodes to highlight. */
export function isSettled(role: GraphNodeRole): boolean {
  return role === "settled" || role === "source" || role === "current";
}

export interface AlgorithmMeta {
  slug: string;
  name: string;
  group: "Sorting" | "Searching" | "Two Pointers" | "Graph" | "Tree" | "DP" | "Data Structures";
  level: "Cơ bản" | "Cấp 2 - Cấp 3" | "Olympiad";
  renderMode: RenderMode;
  summary: string;
}

export interface AlgorithmModule {
  meta: AlgorithmMeta;
  /** The C++ source shown in the code panel; codeLine in steps indexes into this, split by "\n". */
  code: string;
  /** Builds the generator for a given input. For tree/heap algorithms, `input` is the
   *  sequence of values to insert in order. For DP algorithms, see each module's own
   *  doc comment for how it packs extra parameters (e.g. capacity) into the array. */
  run: (input: number[]) => Generator<AlgorithmStep, void, unknown>;
}
