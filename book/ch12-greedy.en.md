# Chapter 12: Greedy algorithms

## Giving change

A shopkeeper owes you ₹786. They do not try every possible mix of notes. They hand over the biggest note that fits, then the next, until nothing is left. That habit is a greedy algorithm.

> **Definition:** A **greedy algorithm** builds an answer step by step, always taking the choice that looks best right now, and never changing it. It is short and fast. It is correct only for some problems.

> **Definition:** An **optimization problem** asks for the best answer out of many allowed ones, such as the fewest coins or the most meetings. An answer that obeys the rules is **feasible**. The best feasible answer is **optimal**.

## When greedy works

> **Definition:** A problem has the **greedy choice property** when some best answer always includes the choice that looks best first. Then that choice is safe to make.

> **Definition:** A problem has **optimal substructure** when a best answer is made of best answers to smaller problems. After the greedy choice, what remains is the same kind of problem.

<!-- widget: coin-picker -->

<!-- code: ch12/01_coin_change.cpp predict -->

**Cost:** one pass over the coins, O(number of coins).

## When greedy fails

<!-- code: ch12/02_greedy_fails.cpp predict -->

> **Most learners get stuck here: trusting the first idea.** Greedy feels right even when it is wrong. Try a few small cases by hand, and look for one where another choice does better.

> **Definition:** A **counterexample** is one input for which a method gives a wrong answer. A single counterexample is enough to prove the method wrong.

## Choosing meetings

One room, many requests. Which should you accept?

| Greedy rule | Always best? |
|---|---|
| shortest meeting first | no |
| earliest start first | no |
| earliest finish first | yes |

Scroll to watch the room fill.

<!-- anim: meetings -->

<!-- code: ch12/03_meetings.cpp predict -->

Why it works: the meeting that ends first leaves the room free for longest. Any best plan can swap its first meeting for this one and lose nothing.

**Cost:** O(n log n) for sorting, then one pass.

## Fractional knapsack

> **Definition:** In the **knapsack problem** you fill a bag with limited room to get the most value. In the **fractional** version you may take part of an item. In the **0/1** version each item is taken whole or not at all.

<!-- code: ch12/04_fractional_knapsack.cpp predict -->

> **Most learners get stuck here: 0/1 is different.** Greedy by value per kilo is correct only when parts are allowed. For the 0/1 version use dynamic programming, in the next chapter.

## Trains and platforms

<!-- code: ch12/05_platforms.cpp predict -->

## Greedy methods you already know

| Algorithm | Greedy choice |
|---|---|
| Dijkstra | finish the nearest vertex |
| Prim | add the cheapest edge out of the tree |
| Kruskal | take the cheapest edge that makes no cycle |
| selection sort | place the smallest remaining value |
| Huffman coding | join the two rarest letters |

## Greedy or dynamic programming?

| | Greedy | Dynamic programming |
|---|---|---|
| choices | one, never undone | all, compared |
| speed | usually faster | usually slower |
| correct | only with a proof | whenever the substructure fits |

## How to attack a new problem

The five-step method on "Rescue boats" from the practice set: carry everyone in the fewest boats of two.

1. Understand: at most two people per boat, and a weight limit.
2. Examples: weights `3 2 2 1` with limit 3 need 3 boats.
3. Brute force: try every pairing. Far too slow.
4. Optimize: the heaviest must go. Give them the lightest partner if both fit. Sort, then two pointers: O(n log n).
5. Test: one person, all too heavy to pair, all light.

## Where you see this

Cash counters, meeting-room booking, file compression and network routing all use greedy choices.

## Pattern cards

> **Pattern:** "most events that do not overlap" → sort by finish time.

> **Pattern:** "fewest groups" with a size limit → sort, then pair from both ends.

> **Pattern:** "cheapest to combine" → min-heap.

> **Pattern:** greedy fails on a small case → think of dynamic programming.

## Edge-case checklist

- one item, or none that fits
- ties: two choices that look equally good
- meetings that touch (one ends as another starts)
- input not sorted yet
- totals that need `long long`
- a counterexample to your rule

## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run your edge-case checklist before you submit.

<!-- practice: ch12 -->
