# Chapter 14: STL cheat sheet

## The toolbox you already own

A carpenter does not make a new hammer for every job. C++ also comes with tools that are already built and tested. This chapter puts the ones you will use most in one place.

> **Definition:** The **STL** (Standard Template Library) is the ready-made part of C++ for storing and processing data. It gives you containers, algorithms and iterators. Using it saves time and avoids bugs.

> **Definition:** A **container** is an object that holds many values, such as a vector, a set or a map. Each kind is good at different jobs. Choosing the right one often decides how fast a program is.

> **Definition:** An **iterator** marks a position inside a container. `begin()` marks the first value and `end()` marks the place just after the last. Many algorithms take two of them.

> **Definition:** An STL **algorithm** is a ready function that works on a range of values, such as `sort` or `count`. You give it where to start and where to stop. It saves you from writing the loop.

## Which tool?

<!-- widget: stl-finder -->

## vector

> **Definition:** A **vector** is an array that can grow and shrink. Values sit side by side, so box i is reached in O(1). Adding at the end is fast, adding in the middle shifts values.

<!-- code: ch14/01_vector.cpp predict -->

| Call | Does | Cost |
|---|---|---|
| `v.push_back(x)` | add at the end | O(1) on average |
| `v.pop_back()` | remove the last | O(1) |
| `v[i]` | read or change box i | O(1) |
| `v.insert(v.begin() + i, x)` | add in the middle | O(n) |
| `v.erase(v.begin() + i)` | remove from the middle | O(n) |
| `v.size()` | number of values | O(1) |

> **Most learners get stuck here: reading past the end.** `v[v.size()]` does not exist. The last value is `v.back()`, and calling it on an empty vector is a bug.

## pair

> **Definition:** A **pair** joins two values into one, called `first` and `second`. They can have different types. Pairs compare by `first`, and by `second` when the first values are equal.

<!-- code: ch14/02_pair_sort.cpp predict -->

> **Definition:** A **comparator** is a function that says whether one value should come before another. Give it to `sort` as the third argument. It must return false for two equal values.

## Ready-made algorithms

<!-- code: ch14/03_algorithms.cpp predict -->

| Algorithm | Does | Cost | Needs sorted data |
|---|---|---|---|
| `sort` | put in order | O(n log n) | no |
| `reverse` | turn around | O(n) | no |
| `max_element`, `min_element` | find the extreme | O(n) | no |
| `accumulate` | add up | O(n) | no |
| `count` | count a value | O(n) | no |
| `find` | search one by one | O(n) | no |
| `binary_search` | is it there? | O(log n) | yes |
| `lower_bound` | first value not smaller | O(log n) | yes |
| `next_permutation` | next arrangement | O(n) | no |

## set and map

> **Definition:** A **set** stores different values in sorted order and ignores repeats. A **map** stores a value for each key, sorted by key. Both are balanced trees, with O(log n) insert, find and erase.

<!-- code: ch14/04_set_map.cpp predict -->

| Need | Sorted | Hashed (faster, no order) |
|---|---|---|
| unique values | `set` | `unordered_set` |
| key to value | `map` | `unordered_map` |
| cost per operation | O(log n) | O(1) on average |

> **Definition:** A **multiset** is a set that keeps repeated values. A **multimap** allows several values for one key. Use them when copies matter.

## stack, queue, deque and priority_queue

<!-- code: ch14/05_stack_queue.cpp predict -->

| Container | Add | Remove | Look | Order out |
|---|---|---|---|---|
| `stack` | `push` | `pop` | `top` | newest first |
| `queue` | `push` | `pop` | `front` | oldest first |
| `deque` | `push_front`, `push_back` | `pop_front`, `pop_back` | `front`, `back` | either end |
| `priority_queue` | `push` | `pop` | `top` | biggest first |

## Headers

| Header | Gives |
|---|---|
| `<vector>`, `<string>`, `<utility>` | vector, string, pair |
| `<algorithm>`, `<numeric>` | sort and friends, accumulate |
| `<set>`, `<map>` | set, map |
| `<unordered_set>`, `<unordered_map>` | hashed versions |
| `<stack>`, `<queue>`, `<deque>` | stack, queue, priority_queue, deque |

## How to attack a new problem

The five-step method on "Next available size" from the practice set.

1. Understand: many questions on the same list of values.
2. Examples: in `8 2 6 4`, the answer for 3 is 4.
3. Brute force: check every value for each question. O(n × q).
4. Optimize: sort once, then `lower_bound` for each question. O((n + q) log n).
5. Test: smaller than all, bigger than all, repeated values.

## Where you see this

Almost every C++ program uses the STL: games keep scores in a map, editors keep undo steps in a stack and servers keep waiting requests in a queue.

## Pattern cards

> **Pattern:** grows at the end and read by position → `vector`.

> **Pattern:** unique and in order → `set`.

> **Pattern:** look up by name → `map` or `unordered_map`.

> **Pattern:** biggest again and again → `priority_queue`.

## Edge-case checklist

- calling `top`, `front` or `back` on an empty container
- `end()` is not a value
- `map[key]` creates a missing key
- erasing while looping over the same container
- sorted data before `binary_search`
- a comparator that returns true for equal values

## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run your edge-case checklist before you submit.

<!-- practice: ch14 -->
