import { bubbleSort } from "./bubble-sort";
import { selectionSort } from "./selection-sort";
import { insertionSort } from "./insertion-sort";
import { binarySearch } from "./binary-search";
import { linearSearch } from "./linear-search";
import { bst } from "./bst";
import { avlTree } from "./avl-tree";
import { minHeap } from "./min-heap";
import { knapsack } from "./knapsack";
import { dijkstra } from "./dijkstra";
import { bfs } from "./bfs";
import { dfs } from "./dfs";
import { unionFind } from "./union-find";
import { unorderedMap } from "./unordered-map";
import { unorderedSet } from "./unordered-set";
import { treeMap } from "./tree-map";
import { treeSet } from "./tree-set";
import { twoPointersConverging } from "./two-pointers-converging";
import { twoPointersSameDirection } from "./two-pointers-same-direction";
import { twoPointersTwoArrays } from "./two-pointers-two-arrays";
import { slidingWindow } from "./sliding-window";
import { kadane } from "./kadane";
import { quickSort } from "./quick-sort";
import { mergeSort } from "./merge-sort";
import { heapSort } from "./heap-sort";
import { lcs } from "./lcs";
import { lis } from "./lis";
import { bitmaskDp } from "./bitmask-dp";
import { treeDp } from "./tree-dp";
import { prefixSum } from "./prefix-sum";
import { binarySearchOnAnswer } from "./binary-search-on-answer";
import { recursionBacktracking } from "./recursion-backtracking";
import { towerOfHanoi } from "./tower-of-hanoi";
import { segmentTree } from "./segment-tree";
import { fenwickTree } from "./fenwick-tree";
import { stackAlg } from "./stack";
import { queueAlg } from "./queue";
import { linkedListAlg } from "./linked-list";
import { bigOPlayground } from "./big-o-playground";
import { monotonicStack } from "./monotonic-stack";
import { topoSort } from "./topo-sort";
import { kruskal } from "./kruskal";
import { kmp } from "./kmp";
import { subsetsBacktracking } from "./subsets-backtracking";
import { coinChange } from "./coin-change";
import { prim } from "./prim";
import { floydWarshall } from "./floyd-warshall";
import type { AlgorithmModule } from "./types";

export const algorithmRegistry: Record<string, AlgorithmModule> = {
  "bubble-sort": bubbleSort,
  "selection-sort": selectionSort,
  "insertion-sort": insertionSort,
  "binary-search": binarySearch,
  "linear-search": linearSearch,
  bst,
  "avl-tree": avlTree,
  "min-heap": minHeap,
  knapsack,
  dijkstra,
  bfs,
  dfs,
  "union-find": unionFind,
  "unordered-map": unorderedMap,
  "unordered-set": unorderedSet,
  "tree-map": treeMap,
  "tree-set": treeSet,
  "two-pointers-converging": twoPointersConverging,
  "two-pointers-same-direction": twoPointersSameDirection,
  "two-pointers-two-arrays": twoPointersTwoArrays,
  "sliding-window": slidingWindow,
  kadane,
  "quick-sort": quickSort,
  "merge-sort": mergeSort,
  "heap-sort": heapSort,
  lcs,
  lis,
  "bitmask-dp": bitmaskDp,
  "tree-dp": treeDp,
  "prefix-sum": prefixSum,
  "binary-search-on-answer": binarySearchOnAnswer,
  "recursion-backtracking": recursionBacktracking,
  "tower-of-hanoi": towerOfHanoi,
  "segment-tree": segmentTree,
  "fenwick-tree": fenwickTree,
  stack: stackAlg,
  queue: queueAlg,
  "linked-list": linkedListAlg,
  "big-o-playground": bigOPlayground,
  "monotonic-stack": monotonicStack,
  "topo-sort": topoSort,
  kruskal,
  kmp,
  "subsets-backtracking": subsetsBacktracking,
  "coin-change": coinChange,
  prim,
  "floyd-warshall": floydWarshall,
};

export function getAlgorithm(slug: string): AlgorithmModule {
  const mod = algorithmRegistry[slug];
  if (!mod) throw new Error(`Unknown algorithm slug: ${slug}`);
  return mod;
}
