# Chapter 5: Sorting

## Cards in your hand

You pick up playing cards one at a time. Each new card goes into its right place among the ones you already hold, and the bigger cards shift over to make room. After the last card your hand is in order. You just ran a sorting algorithm.

> **Definition:** **Sorting** means arranging values in order. **Ascending** order goes from smallest to biggest; **descending** order goes from biggest to smallest. Marks, prices and names are things you often need sorted.

## Why sort at all?

Sorted data makes other jobs easy:

- Binary search (Chapter 2) works only on sorted arrays.
- Equal values end up side by side, so counting different values takes one pass.
- The two closest numbers are always neighbours.

> **Definition:** To **swap** two values means to exchange their places. In C++ you need a third variable to hold one value while the other moves. C++ has `swap(a, b)` that does this for you.

## Bubble sort: swap neighbours

Look at the first two values. If they're in the wrong order, swap them. Move one step right and do it again, all the way to the end. The biggest value gets carried to the last box, like a bubble rising to the top.

> **Definition:** A **pass** is one walk over the array. **Bubble sort** makes pass after pass, swapping neighbours that are in the wrong order, until a pass makes no swap. After each pass one more big value has reached its place at the end.

<!-- flow: sort-passes -->

<!-- anim: sort-bubble -->

<!-- code: ch05/01_bubble_sort.cpp predict -->

After pass 1 the biggest value is in place, after pass 2 the two biggest, and so on. That's why each pass can stop one box earlier.

> **Easy to miss: the inner loop's limit.** The loop looks at `a[i + 1]`, so `i` must stop at `n - 2` at most: `i < n - 1 - pass`. With `i < n` the last comparison reads outside the array.

**Cost:** two loops inside each other, so O(n²) in the worst and average case. On an array that's already sorted, the first pass makes no swap and the function stops: O(n).

## Selection sort: pick the smallest

> **Definition:** **Selection sort** finds the smallest value in the unsorted part and swaps it into the next position, one position at a time. It always scans the whole unsorted part, so it takes O(n²) time, but it makes very few swaps.

<!-- flow: select-passes -->

<!-- anim: sort-selection -->

<!-- code: ch05/02_selection_sort.cpp predict -->

It always searches the whole unsorted part, even if the array is already sorted, so it's O(n²) in every case. Its good side: it makes at most n - 1 swaps.

## Insertion sort: arrange your hand

> **Definition:** **Insertion sort** keeps the left part of the array sorted and inserts each new value into its place in that part. Many people sort playing cards this way. It is fast when the data is almost sorted.

<!-- flow: insert-passes -->

<!-- anim: sort-insertion -->

<!-- code: ch05/03_insertion_sort.cpp predict -->

### Dry run

`hand = 7 3 9 2 5`:

| i | card | cards that move right | array after |
|---|---|---|---|
| 1 | 3 | 7 | 3 7 9 2 5 |
| 2 | 9 | none | 3 7 9 2 5 |
| 3 | 2 | 9, 7, 3 | 2 3 7 9 5 |
| 4 | 5 | 9, 7 | 2 3 5 7 9 |

**Cost:** O(n²) in the worst case (biggest first), but only O(n) when the array is already sorted, because no card has to move. That makes it a good choice for small or nearly sorted data.

## Race them

The three sorts below get the same numbers. Each tick, every one of them makes one comparison. Watch who finishes first, then try a sorted list and a reversed one.

<!-- widget: sort-race -->

## Merge sort: split and merge

> **Definition:** **Divide and conquer** means splitting a problem into smaller copies of itself, solving each one, and combining the answers. **Merge sort** splits the array in half, sorts each half with merge sort, and merges the two sorted halves. Merge sort takes O(n log n) time but needs extra space for merging.

> **Definition:** To **merge** two sorted lists means to combine them into one sorted list by repeatedly taking the smaller of the two front values. Only the front of each list needs checking, so lists of n and m values take O(n + m) time.

<!-- flow: merge-split -->

<!-- anim: merge-tree -->

It's the recursion from Chapter 4. The base case is a piece with one value: it's already sorted.

<!-- anim: sort-merge -->

<!-- code: ch05/04_merge_sort.cpp predict -->

> **Easy to miss: the leftovers.** When one half runs out, the other still has values. Without the two small `while` loops after the main one, those values are lost.

**Cost:** the array can be halved about log₂ n times, and merging each level touches all n values: O(n log n) in every case. It needs a second array for merging, so its extra space is O(n).

## Counting comparisons

How big is the difference between O(n²) and O(n log n)? Count and see:

<!-- code: ch05/05_count_comparisons.cpp predict -->

For 1,000 numbers bubble sort compares about 100 times more often than merge sort. For 10 lakh numbers the gap is around 50,000 times: hours against well under a second.

## Quick sort: place one, split the rest

> **Definition:** A **pivot** is the value you pick to split an array. **Quick sort** moves smaller values to its left and bigger ones to its right, then sorts both sides. After one split the pivot is in its final place.

<!-- flow: quick-partition -->

<!-- anim: sort-quick -->

<!-- code: ch05/07_quick_sort.cpp predict -->

**Cost:** O(n log n) on average. If the pivot is always the smallest or biggest value, for example on an already sorted array with this code, it falls to O(n²). Real libraries choose the pivot more carefully.

## Shell sort: long jumps first

> **Definition:** **Shell sort** runs insertion sort on values that are a **gap** apart, and shrinks the gap until it is 1. Big gaps move values a long way quickly, and the last pass with gap 1 finishes the job.

<!-- flow: shell-gaps -->

<!-- anim: sort-shell -->

<!-- code: ch05/08_shell_sort.cpp predict -->

**Cost:** it depends on the gaps. Halving them, as here, is O(n²) at worst, and usually far faster than plain insertion sort.

## Heap sort: biggest to the end

> **Definition:** A **max-heap** is a tree in which every parent is at least as big as its children. An array can hold it: the children of box i are boxes 2i + 1 and 2i + 2. So the biggest value is always at the top, in box 0.

<!-- anim: sort-heap -->

<!-- code: ch05/09_heap_sort.cpp predict -->

**Cost:** O(n log n), with no extra array. Chapter 10 returns to heaps.

## Radix sort: digit by digit

> **Definition:** **Radix sort** sorts numbers one digit at a time, from the last digit to the first, without comparing the numbers. It groups the numbers by digit, 0 to 9, and equal digits keep their earlier order.

<!-- flow: radix-passes -->

<!-- anim: sort-radix -->

<!-- code: ch05/10_radix_sort.cpp predict -->

**Cost:** O(d × (n + 10)), where d is the number of digits. This version works for numbers that are 0 or more.

## Stable and in-place

> **Definition:** A sort is **stable** if values that compare as equal stay in their original order. A sort is **in-place** if it needs only O(1) extra memory. Merge sort is stable but not in-place, while heap sort is in-place but not stable.

Stability matters when each value carries more data. Sort students by marks with a stable sort, and two students with 90 stay in the order they had before.

| Sort | Best | Worst | Extra space | Stable |
|---|---|---|---|---|
| bubble | O(n) | O(n²) | O(1) | yes |
| selection | O(n²) | O(n²) | O(1) | no |
| insertion | O(n) | O(n²) | O(1) | yes |
| merge | O(n log n) | O(n log n) | O(n) | yes |
| quick | O(n log n) | O(n²) | O(log n) to O(n) | no |
| shell | O(n log n) | O(n²) | O(1) | no |
| heap | O(n log n) | O(n log n) | O(1) | no |
| radix | O(d(n + 10)) | O(d(n + 10)) | O(n + 10) | yes |

<!-- extra -->
## The sort C++ gives you

In real programs and in contests you rarely write your own sort. `<algorithm>` has one that is fast and well tested.

> **Definition:** A **comparator** is a rule that says which of two values should come first. `greater<int>()` is a ready-made comparator for biggest first. You give it to `sort` as the third argument.

<!-- code: ch05/06_std_sort.cpp predict -->

`sort(a, a + n)` is O(n log n). It isn't stable; use `stable_sort` when you need that.

> **Easy to miss: the end is one past the last box.** `sort(a, a + n)` sorts boxes 0 to n - 1. Writing `a + n - 1` leaves the last value where it was.

<!-- /extra -->
<!-- extra -->
## How to attack a new problem

Here's the five-step method on "Closest two prices" from the practice set: find the smallest difference between any two numbers.

1. Understand: over every pair, which difference is smallest?
2. Examples: `40 10 33 100 37` gives 3 (40 and 37). `7 1 7 3` gives 0, because two values are equal.
3. Brute force: try every pair with two loops. O(n²): too slow for n = 100,000.
4. Optimize: after sorting, the closest pair must be neighbours. Sort, then one pass: O(n log n).
5. Test: two numbers, equal numbers, negative numbers, and the biggest gap (does it fit in `int`?).

<!-- /extra -->
## Where you see this

"Price: low to high" on a shopping app is a sort. So are your contacts list, a game leaderboard and the newest-first order in your gallery. Python's sort, and Java's sort for objects, are built on merge sort and insertion sort, and C++ `sort` switches to insertion sort for small pieces.

<!-- extra -->
## Pattern cards

> **Pattern:** "closest", "duplicates", "how many different" → sort first, then compare neighbours, O(n log n).

> **Pattern:** two lists that are already sorted → merge them with one index in each, O(n + m).

> **Pattern:** n up to 10^5 → use `sort`. Bubble, selection and insertion sort are too slow.

> **Pattern:** small or nearly sorted data → insertion sort is fast.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- n = 1, and n = 0 if allowed
- already sorted, and sorted backwards
- all values equal, or many repeats
- negative values
- differences or sums that overflow `int`
- the array bounds: `a[i + 1]` and `a + n`

<!-- /extra -->
<!-- extra -->
## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run the edge-case checklist before you submit.

<!-- practice: ch05 -->

<!-- /extra -->