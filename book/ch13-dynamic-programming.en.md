# Chapter 13: Dynamic programming

## Not solving it twice

Someone asks you 1+1+1+1+1 and you say 5. They add one more +1 and you say 6 at once. You did not count again, because you remembered. That is dynamic programming.

> **Definition:** **Dynamic programming** (DP) solves a problem by solving smaller ones once and saving their answers. Later steps reuse those answers. It turns many slow recursions into fast programs.

> **Definition:** A problem has **overlapping subproblems** when the same smaller problem is needed many times. It has **optimal substructure** when the best answer is built from best smaller answers. DP needs both.

## Memoization: top down

> **Definition:** **Memoization** means keeping recursion as it is, and storing each answer the first time it is worked out. The next request reads the stored value. It is also called top-down DP.

<!-- code: ch13/01_fib_memo.cpp predict -->

Plain recursion needs 41 calls for fib(7). With the memo it needs 13.

## Tabulation: bottom up

> **Definition:** **Tabulation** fills a table from the smallest case upwards with a loop. No recursion is needed. It is also called bottom-up DP.

<!-- anim: stairs-table -->

<!-- code: ch13/02_stairs_table.cpp predict -->

> **Definition:** The **state** says which smaller problem a box of the table stands for. The **transition** is the rule that fills a box from earlier boxes. The **base case** is the box you fill directly.

## Fewest coins

<!-- widget: dp-table -->

<!-- code: ch13/03_min_coins.cpp predict -->

Greedy gave 3 coins for this in Chapter 12. DP tries every last coin and finds 2.

## 0/1 knapsack

<!-- code: ch13/04_knapsack.cpp predict -->

> **Most learners get stuck here: the loop direction.** Go from big room to small. Going upwards lets the same item be taken again and again.

## Two words: longest common subsequence

> **Definition:** A **subsequence** keeps letters in their order but may skip some. The **longest common subsequence** is the longest one that two words share. File comparison tools use this idea.

<!-- code: ch13/05_common_subsequence.cpp predict -->

## Crossing a grid

<!-- code: ch13/06_grid_paths.cpp predict -->

## The steps for any DP problem

| Step | Question |
|---|---|
| 1. state | what does one box mean? |
| 2. transition | how do earlier boxes make this one? |
| 3. base case | which boxes are known at once? |
| 4. order | which boxes must be filled first? |
| 5. answer | which box holds the result? |

## How to attack a new problem

The five-step method on "Not two neighbours" from the practice set.

1. Understand: pick numbers, never two next to each other.
2. Examples: `2 7 9 3` gives 11.
3. Brute force: try every choice. O(2^n).
4. Optimize: for each number keep the best with it taken and with it skipped. O(n).
5. Test: one number, two numbers, all equal.

## Where you see this

Spell checkers, map routes, file comparison and video game path planning use dynamic programming.

## Pattern cards

> **Pattern:** "number of ways" → add the ways from earlier states.

> **Pattern:** "fewest" or "most" with choices that repeat → DP over the amount.

> **Pattern:** two strings → a table indexed by both lengths.

> **Pattern:** a recursion that repeats itself → add a memo.

## Edge-case checklist

- n = 0 or n = 1
- no valid answer
- all values negative
- table indexes at the border
- numbers that overflow
- loop direction in knapsack

## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run your edge-case checklist before you submit.

<!-- practice: ch13 -->
