# Chapter 8: Search techniques

## Searching: finding a value

> **Definition:** **Searching** means finding where a value is stored, or learning that it is not there. The value you look for is called the **target**. A search answers with a position, or with -1 when the target is missing.

You need one book from a shelf, one contact in a phone, one name on a list. Every search is the same job: pick a place, compare, and decide where to look next.

<!-- anim: story-search -->

The steps of every search:

1. Pick the first place to look.
2. Compare the value there with the target.
3. If they are equal, stop and report the position.
4. If not, pick the next place to look.
5. If no place is left, stop and report -1.

```text
ALGORITHM Search(a, n, target)
  place ← first place to look
  WHILE a place is left to look
    IF a[place] = target
      RETURN place
    END IF
    place ← next place to look
  END WHILE
  RETURN -1
```

Searches differ only in how they pick the next place. Linear search takes the next box. Binary search takes the middle of what is left. A hash table works out the box from the value itself.

<!-- flow: search -->

| Search | Needs sorted data? | Checks in the worst case | Where |
|---|---|---|---|
| Linear | no | n | below |
| Sequential (sorted) | yes | n, but can stop early | below |
| Binary | yes | about log₂ n | below |
| Indexed | yes | one look in the index, then one block | later in this chapter |
| Hash table | no | about 1 | later in this chapter |

## Linear search: check every box

> **Definition:** **Linear search** checks the elements one by one from the start until it finds the value or runs out. It works on any array, sorted or not, and takes up to n checks.

You lost your roll number slip, and the class list isn't sorted. The only way to find your name is to start at the top and check each one until it shows up.

<!-- flow: linear-scan -->

<!-- anim: ds-linear -->

<!-- code: ch02/03_linear_search.cpp predict -->

If the value is in the first box, you're done in one step. If it isn't there at all, you check all n boxes. Big-O describes the worst case, so linear search is O(n).

## Sequential search: stop early on a sorted list

> **Definition:** **Sequential search** on a **sorted** list checks the elements in order, like linear search, but stops as soon as it meets a value bigger than the target. Everything after that is bigger too, so the target cannot be there. (Some books use "sequential search" as another name for linear search. Here it means this sorted version.)

Looking for the name "Meena" in a class list that is in alphabetical order, you stop at "Neha": the list has already passed the place where Meena would be.

<!-- flow: sequential-stop -->

<!-- anim: ds-sequential -->

<!-- code: ch08/07_sequential_search.cpp predict -->

A value that is there costs the same as in linear search. A missing value can save checks. In the worst case (a target bigger than everything) all n boxes are still checked, so it is still O(n). Binary search, next, does much better on sorted data.

## Binary search: open the dictionary in the middle

To find "mango" in a paper dictionary, you don't start at page 1. You open it near the middle, see "lemon", and know mango comes later. So you throw away the first half and repeat on the second half. Every look cuts the remaining pages in half.

<!-- anim: halving -->

> **Definition:** An array is **sorted** (in ascending order) when every element is less than or equal to the next one: `5 12 18 23`. Descending order is the reverse, biggest first. Some algorithms, such as binary search, work only on sorted data.

> **Definition:** **Binary search** finds a value in a sorted array by looking at the middle element and throwing away the half that can't contain the value, again and again. Each check halves what is left, so a million sorted values need only about 20 checks.

It only works when the array is sorted.

<!-- flow: binary-steps -->

<!-- anim: ds-binary -->

<!-- code: ch02/04_binary_search.cpp predict -->

`low` and `high` mark the part of the array that could still hold the answer. Each step looks at the middle box and throws away the half that can't contain the target. When `low` passes `high`, nothing is left, so the value isn't there.

`mid = (low + high) / 2` is the middle box. (Dividing whole numbers drops the .5, so 9 / 2 is 4.) Later, with huge arrays, you'll see `low + (high - low) / 2`: same answer, but it can't overflow.

### Dry run

Search for 41 in `5 12 18 23 37 41 59 64 78 90`:

| step | low | high | mid | a[mid] | decision |
|---|---|---|---|---|---|
| 1 | 0 | 9 | 4 | 37 | 37 < 41, go right: low = 5 |
| 2 | 5 | 9 | 7 | 64 | 64 > 41, go left: high = 6 |
| 3 | 5 | 6 | 5 | 41 | found at index 5 |

Three looks instead of six. Your turn: search for 18 in the same array and fill the table on paper before you check Appendix B. (The website checks each cell as you type.)

| step | low | high | mid | a[mid] | decision |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

<!-- widget: dry-run -->

> **Easy to miss: off-by-one in binary search.** Three things have to agree: `high` starts at `n - 1`, the loop is `while (low <= high)`, and you move to `mid + 1` or `mid - 1`, never to `mid`. Change any one of them and the loop either skips the answer or never stops.

## Hashing: finding a contact by name

Your phone holds hundreds of contacts, yet a name appears the moment you type it. The phone does not read the whole list. It works out from the name where to look. That idea is hashing.

> **Definition:** **Hashing** turns a key into a position, so a value can be found without searching everything. On average one step finds it. Contact lists, caches and password checks use it.

> **Definition:** A **key** is what you search by, such as a name. The **value** is what belongs to it, such as a phone number. Together they make a **key-value pair**.

## The hash table

> **Definition:** A **hash table** is an array of boxes, often called **buckets**. Each key is stored in the box chosen for it. To search, you go straight to that box.

> **Definition:** A **hash function** is the rule that turns a key into a box number. The same key must always give the same number. A good one spreads keys evenly over the boxes.

<!-- flow: hash-table -->

<!-- anim: ds-hash -->

<!-- code: ch08/01_hash_function.cpp predict -->

### Common hash functions

| Method | Rule | Example for key 1234, table size 10 |
|---|---|---|
| division | key % size | 4 |
| mid-square | middle digits of key × key | 1522756, middle digit 2 |
| folding | add parts of the key, then % size | (12 + 34) % 10 = 6 |

For the division method, a prime table size usually spreads keys better.

## Collisions

> **Definition:** A **collision** happens when two different keys get the same box. It cannot be avoided when there are more possible keys than boxes. Every hash table needs a rule for it.

## Chaining

> **Definition:** In **chaining** every box holds a linked list of all keys that hashed there. A new key is added to its box's list. A search walks only that one list.

<!-- code: ch08/02_chaining.cpp predict -->

> **Most learners get stuck here: searching the wrong box.** Search must use the same hash function as insert. Change the table size and every key has to be placed again.

## Open addressing

> **Definition:** In **open addressing** all keys stay inside the table. When a box is taken, the program tries other boxes in a fixed order, which is called **probing**.

> **Definition:** **Linear probing** tries the next box, then the next, wrapping round to the start. It is simple, but filled boxes bunch together, which is called **clustering**.

Scroll to watch keys find their places.

<!-- anim: probing -->

<!-- code: ch08/03_linear_probing.cpp predict -->

> **Most learners get stuck here: a full table.** If no box is empty, the probing loop never ends. Keep some boxes free.

Two other ways to probe: **quadratic probing** jumps 1, 4, 9 boxes, and **double hashing** uses a second hash function for the jump size.

## Load factor

> **Definition:** The **load factor** is the number of keys divided by the number of boxes. A higher load factor means more collisions. Libraries make the table bigger when it passes a limit. This is called **rehashing**.

**Cost:** insert, search and delete take O(1) on average. If every key lands in one box, they fall to O(n).

<!-- extra -->
## unordered_map

> **STL way:** `unordered_map` stores key-value pairs in a hash table, and `unordered_set` stores keys only. `m[key]` reads or creates a value, and `m.count(key)` asks whether a key exists.

<!-- code: ch08/04_count_votes.cpp predict -->

> **Most learners get stuck here: reading creates.** `m[key]` adds the key with value 0 if it is missing. Use `m.count(key)` when you only want to check.

<!-- /extra -->
<!-- extra -->
## Trading memory for speed

<!-- code: ch08/05_pair_sum.cpp predict -->

Two nested loops need O(n²). Remembering seen values needs O(n) memory and finishes in O(n).

<!-- /extra -->
## Indexing

> **Definition:** An **index** is a small extra table that tells you where records are, like the index at the back of a book. A **dense index** has one entry for every record. A **sparse index** has one entry for each block of sorted records.

<!-- flow: index-blocks -->

<!-- anim: ds-indexed -->

<!-- code: ch08/06_sparse_index.cpp predict -->

| | Hashing | Sorted data with an index |
|---|---|---|
| find one exact key | O(1) on average | O(log n) with binary search |
| find all keys from 20 to 40 | check everything | start at 20 and walk on |
| keeps order | no | yes |

Databases offer both kinds. Large ones often store the index as a B+ tree, which Chapter 9 describes.

<!-- extra -->
## How to attack a new problem

The five-step method on "Pieces that add to k" from the practice set: count continuous pieces with sum k.

1. Understand: pieces are next to each other, and values may be negative.
2. Examples: `1 1 1` with k = 2 gives 2.
3. Brute force: every start and every end. O(n²).
4. Optimize: a piece equals one running total minus an earlier one. Count earlier totals in a map: O(n).
5. Test: negative values, k = 0, a piece that starts at the first box.

<!-- /extra -->
## Where you see this

Your contacts list, a browser's cache, spell checkers and database lookups all use hashing. Websites also store a hash of your password, made by a much stronger kind of hash function, so they never keep the password itself.

<!-- extra -->
## Pattern cards

> **Pattern:** "have I seen this before?" → hash set, O(1) per check.

> **Pattern:** "how many times does each appear?" → hash map of counts.

> **Pattern:** "find the partner of x" → store values in a map as you walk.

> **Pattern:** need the keys in order → use sorting or a tree, not a hash table.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- a key that is not there
- many equal keys
- all keys colliding in one box
- negative keys with `%`, which can give a negative result
- a full table with linear probing
- sums that do not fit in `int`

<!-- /extra -->
<!-- extra -->
## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run your edge-case checklist before you submit.

<!-- practice: ch08 -->

<!-- /extra -->