# Chapter 10: Heaps

## The emergency room

A hospital does not treat people in the order they arrived. A heart patient goes before a sprained ankle, even if the ankle came first. New patients keep arriving, and the desk must always know who is most urgent. A heap answers that quickly.

> **Definition:** A **heap** is a binary tree that is complete and follows an order between parent and child. The most important value is always at the top. It is the usual way to build a priority queue.

## Two rules

> **Definition:** A tree is **complete** when every level is full, except possibly the last, which fills from the left. This leaves no gaps, so a complete tree fits neatly in an array.

> **Definition:** In a **max-heap** every parent is at least as big as its children, so the biggest value is on top. In a **min-heap** every parent is at most as big as its children, so the smallest is on top.

A heap is **not** sorted. Only parents and children are compared, and two children can be in either order.

## A tree inside an array

> **Definition:** A heap stores its tree level by level in an **array**. For the node in box i, the children are in boxes 2i + 1 and 2i + 2, and the parent is in box (i - 1) / 2. No pointers are needed.

<!-- flow: heap-array -->

<!-- anim: ds-heap -->

<!-- code: ch10/01_heap_array.cpp predict -->

| box | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| value | 50 | 30 | 40 | 10 | 20 | 35 |
| parent box | none | 0 | 0 | 1 | 1 | 2 |

## Insert: climb up

> **Definition:** **Sift up** (or bubble up) moves a value towards the top by swapping it with its parent while the order is wrong. It is used after adding a value at the end.

Scroll to watch 50 climb.

<!-- anim: sift-up -->

<!-- code: ch10/02_insert.cpp predict -->

> **Most learners get stuck here: the top has no parent.** Check `i > 0` first. With `i` equal to 0, `(i - 1) / 2` is 0 and the node would compare with itself.

## Remove the top: sink down

> **Definition:** **Sift down** (or sink) moves a value towards the leaves by swapping it with the better of its children. It is used after the top is removed and the last value takes its place.

<!-- code: ch10/03_remove_top.cpp predict -->

> **Most learners get stuck here: picking the wrong child.** In a max-heap swap with the **bigger** child. Swapping with the smaller one breaks the rule immediately.

**Cost:** insert and remove walk one path from top to bottom, so O(log n). Reading the top is O(1).

## Building a heap

> **Definition:** **Heapify** turns any array into a heap by sifting down every parent, starting from the last one. It takes O(n) time, which is faster than inserting the values one by one.

<!-- code: ch10/04_build_heap.cpp predict -->

Why O(n)? Half the nodes are leaves and do nothing. Most of the others are near the bottom and sink only a step or two.

<!-- extra -->
## priority_queue

> **STL way:** `priority_queue<int>` is a max-heap. For a min-heap write `priority_queue<int, vector<int>, greater<int>>`. It offers `push`, `top`, `pop`, `size` and `empty`.

<!-- code: ch10/05_priority_queue.cpp predict -->

<!-- /extra -->
<!-- extra -->
## Keeping the best k

<!-- code: ch10/06_top_three.cpp predict -->

A heap of size k uses little memory, so it works even when the values keep arriving.

<!-- /extra -->
## Where heaps are used

| Job | Why a heap |
|---|---|
| task scheduling | always run the most urgent task |
| heap sort (Chapter 5) | take the biggest out again and again |
| shortest paths (Chapter 11) | always expand the nearest place |
| top k results | keep only k values |
| running median | one max-heap and one min-heap |

## Heap, BST or sorted array?

| Operation | Heap | Balanced BST | Sorted array |
|---|---|---|---|
| read the biggest | O(1) | O(log n) | O(1) |
| insert | O(log n) | O(log n) | O(n) |
| remove the biggest | O(log n) | O(log n) | O(1) |
| search any value | O(n) | O(log n) | O(log n) |

<!-- extra -->
## How to attack a new problem

The five-step method on "Tie the ropes" from the practice set: join all ropes with the smallest total cost.

1. Understand: each join costs the sum of the two ropes.
2. Examples: `4 3 2 6` gives 29.
3. Brute force: try every order of joins. Far too slow.
4. Optimize: short ropes should be counted most often, so always join the two shortest. A min-heap gives them: O(n log n).
5. Test: one rope, two ropes, many equal ropes, large lengths.

<!-- /extra -->
## Where you see this

Operating systems choose the next process, delivery apps pick the most urgent order and map apps find the next nearest road with heaps.

<!-- extra -->
## Pattern cards

> **Pattern:** "largest" or "smallest" again and again while values arrive → heap.

> **Pattern:** "k-th largest", "top k" → min-heap of size k.

> **Pattern:** "combine the two cheapest" → min-heap.

> **Pattern:** need to search any value → a heap is the wrong tool.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- empty heap before `top` or `pop`
- one value
- equal values
- a node with only a left child
- k equal to 1 and k equal to n
- sums that need `long long`

<!-- /extra -->
<!-- extra -->
## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run your edge-case checklist before you submit.

<!-- practice: ch10 -->

<!-- /extra -->