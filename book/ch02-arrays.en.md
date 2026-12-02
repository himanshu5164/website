# Chapter 2: Arrays and Big-O

## Train seats

A train coach has 72 seats in a row, numbered 1 to 72. Your ticket says seat 41, so you walk straight to it. You don't check seats 1 to 40 on the way. That's the whole idea behind an array: a row of boxes of the same type, side by side in memory, each with a number. Because every box is the same size, the computer can jump to box 41 in one step.

> **Definition:** An **array** is a fixed number of values of the same type, stored side by side in memory. Each value is an **element**, and you reach it by its **index**, from 0 to n - 1, where n is the number of elements. The marks of a class or the seats of a train coach fit well in an array.

C++ numbers the boxes from 0, so a coach with 72 seats has indexes 0 to 71.

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| value | 42 | 7 | 19 | 88 | 3 | 56 |

`a[3]` is 88. Reading or changing `a[i]` takes the same time whether the array has 6 boxes or 6 million.

<!-- anim: array-memory -->

<!-- anim: ds-array -->

## What is a data structure?

> **Definition:** A **data structure** is a way of storing values so that a program can use them well. It decides where each value sits and how you reach it. The right one makes a task fast: a contacts list needs quick search, a ticket line needs fair order.

An array is the first one you meet. The others in this book keep values in different shapes.

<!-- flow: ds-types -->

> **Definition:** In a **linear** data structure the values sit in one line, and each has a next one, like students in a queue. Arrays, linked lists, stacks and queues are linear. In a **non-linear** one a value can lead to several others, as in trees and graphs.

> **Definition:** A **primitive** type holds one value, such as `int`, `char`, `double` or `bool`. C++ gives you these ready to use. A **non-primitive** type holds many values together, such as an array of 100 marks.

> **Definition:** A **static** structure has a fixed size that you choose when you create it, like an array. It is simple and fast, but it cannot grow. A **dynamic** one grows and shrinks while the program runs, like a linked list.

The other names in the picture, in brief. Each gets its own chapter.

> **Definition:** A **linked list** is a chain of boxes called nodes. Each node holds a value and tells you where the next node is. Adding a value in the middle only changes links, so nothing has to shift.

> **Definition:** A **stack** adds and removes values at the same end, called the top. The last value you put in is the first to come out (last in, first out). A pile of plates and the Undo button work this way.

> **Definition:** A **queue** adds values at the back and removes them from the front. The first value to arrive is the first to leave (first in, first out). A ticket counter and printer jobs work this way.

> **Definition:** A **tree** starts at one top value called the root. Each value can branch into others below it, and there are no loops. Folders inside folders on your computer form a tree.

> **Definition:** A **graph** is a set of points, called vertices, joined by lines, called edges. Any point can connect to any other, and loops are allowed. Cities joined by roads, or friends in a social app, form a graph.

> **Definition:** An **abstract data type** (ADT) says what you can do with the data, not how it is stored. A stack is an ADT: you can push, pop and look at the top. An array or a linked list can do the storing, and the user of the stack does not need to know which.

### Memory representation

> **Definition:** **Memory representation** is the way a data structure is laid out in the computer's memory. Some keep their values side by side in one block, like an array. Others place them anywhere and store addresses to connect them, like a linked list.

An array sits in one unbroken block. If it starts at address 1000 and each `int` takes 4 bytes, then `a[3]` is at 1000 + 3 × 4 = 1012. One multiplication finds any box, so access costs the same for box 0 and box 5000. A linked structure keeps its pieces anywhere and stores addresses to connect them.

### The basic operations and their cost

| Operation | What it means | Unsorted array |
|---|---|---|
| access | read box i | O(1) |
| traverse | visit every value | O(n) |
| search | find a value | O(n) |
| insert | add a value in the middle | O(n) |
| delete | remove a value from the middle | O(n) |
| update | change box i | O(1) |

The O(...) marks are explained in the section after this one.

> **Definition:** **Data** is a raw fact, such as the text `11/03/2007`. **Information** is data with a meaning, such as "this is the date of birth of a student". Programs store data and turn it into information.

> **Definition:** A **concept** says what a structure does, without code: an abstract data type, an algorithm, pseudocode. A **mechanism** is the concrete version you can run: a C++ type and the program that works on it.

### Why study data structures and algorithms?

A dictionary is quick to search because its words are sorted. Unsorted, you would read it page by page. A city map keeps places as points and roads as lines, so you can find a route. Data structures decide how data is kept, and algorithms decide how it is used. Together they make a program fast and able to handle large data.

**Case study: a library.** The librarian needs to search for a book by title, add a new book and remove a damaged one.

| Concept (what to do) | Mechanism (how it is done) |
|---|---|
| abstract, independent of any language | concrete, written in one language |
| about logic | about implementation |
| algorithm, abstract data type | program, data structure |

**Choosing a data structure.** First list the operations the problem needs. Then ask: do inserts happen only at the start, or at any time? Can values be deleted? Are values read in order, or must any one of them be found quickly?

## Visiting every element

> **Definition:** **Traversal** means visiting every element of a data structure once, in order. Adding up all the prices on a bill is a traversal. It takes n steps for n elements.

Most array work is "go through every box once and do something": add them up, find the biggest, count something.

<!-- code: ch02/01_traversal.cpp predict -->

Notice that `best_day` starts at 0, the index of a real element. If it started at some made-up value, you'd have to be sure that value is smaller than every possible input. Starting from a real element skips that question completely.

## Where an array lives: addresses

> **Definition:** The elements of an array sit side by side in memory. The **base address** is the address of the first one. So address of a[i] = base + i × size, where size is the number of bytes in one element. This is why reading a[i] takes one step.

With base 1000 and 4-byte `int`, a[3] sits at 1000 + 3 × 4 = 1012.

> **Definition:** A **two-dimensional array** has rows and columns, like a mark sheet. Memory is one long line, so it is stored either **row-major** (row after row) or **column-major** (column after column). C++ uses row-major.

| Order | Address of a[i][j] in an array of R rows and C columns |
|---|---|
| row-major | base + (i × C + j) × size |
| column-major | base + (j × R + i) × size |

### Finding an element

> **Definition:** **Address calculation** works out where an element sits from its row and column. No searching is needed, only a multiplication and an addition.

<!-- flow: array-mem -->

<!-- flow: grid-mem -->

<!-- anim: ds-address -->

<!-- code: ch02/13_addresses.cpp predict -->

**Cost:** O(1).

## Big-O: how the work grows

> **Definition:** **Time complexity** describes how the number of steps an algorithm takes grows as the **input size** n grows. **Big-O notation** writes that growth, keeping only the fastest-growing part: O(1), O(n), O(n²). It compares how algorithms scale, not how many seconds they take.

Big-O answers one question: if the input gets 10 times bigger, how much more work does the program do?

Count the steps of the loop above. With 7 days it does 7 steps. With a year of data it does 365. The work grows in a straight line with n, so we write **O(n)**, "order n". Reading `a[3]` takes one step no matter how big the array is, so that's **O(1)**.

<!-- flow: bigo-chart -->

<!-- anim: ds-growth -->

You don't need formulas to use Big-O. Count how many times the innermost line runs as n grows, and keep only the biggest term. A loop inside a loop over the same array runs n × n times: O(n²). That's fine for n = 1,000 (a million steps) and hopeless for n = 1,000,000 (a trillion steps).

A handy rule: a normal computer does about 10^8 simple steps per second, and online judges usually give you 1 to 2 seconds.

| n up to | What usually fits |
|---|---|
| 10 to 20 | O(2^n), trying every subset |
| 1,000 to 5,000 | O(n²) |
| 100,000 to 1,000,000 | O(n log n) or O(n) |
| bigger | O(log n) or O(1) |

## Inserting and deleting in the middle

Picture the queue at a ticket counter. Someone joins at position 1, and everyone from position 1 onward steps back one place to make room. If the person at position 3 leaves, everyone behind them steps forward. An array works exactly like that, so inserting or deleting in the middle costs O(n) moves.

<!-- flow: array-shift -->

<!-- anim: shift -->

<!-- code: ch02/02_insert_delete.cpp predict -->

Adding or removing at the end moves nobody (only n changes), so it's O(1). That's why later chapters switch to other structures when you need to insert in the middle a lot.

> **Later:** `vector` has `insert` and `erase`, which do this shifting for you. They're still O(n), because the shifting still happens.

## Insert and delete, one case at a time

> **Most learners get stuck here: the direction of the loop.** To insert, move values starting from the **end**. To delete, move them starting from the **gap**. The wrong direction copies one value over all the others. Also check for a full array before inserting and an empty one before deleting.

### Insert at the beginning

> **Definition:** **Insertion at the beginning** puts a new value in box 0. Every value already there must first move one step right. The array needs one free box.

<!-- code: ch02/07_insert_begin.cpp predict -->

**Cost:** n moves, so O(n).

### Insert at the end

> **Definition:** **Insertion at the end** puts a new value in the first free box, box n. No other value moves. It is the cheapest insert.

<!-- code: ch02/08_insert_end.cpp predict -->

**Cost:** one step, O(1).

### Insert at any position

> **Definition:** **Insertion at a position** puts a new value in box pos, where pos is from 0 to n. The values from pos onwards move one step right first. Position 0 is the beginning and position n is the end.

<!-- code: ch02/09_insert_position.cpp predict -->

**Cost:** n - pos moves, O(n) at worst.

### Delete from the beginning

> **Definition:** **Deletion at the beginning** removes the value in box 0. Every other value moves one step left to close the gap. Then n goes down by 1.

<!-- code: ch02/10_delete_begin.cpp predict -->

**Cost:** n - 1 moves, so O(n).

### Delete from the end

> **Definition:** **Deletion at the end** removes the last value. Only n changes, so nothing moves. The old value stays in memory but is not used.

<!-- code: ch02/11_delete_end.cpp predict -->

**Cost:** one step, O(1).

### Delete from any position

> **Definition:** **Deletion at a position** removes the value in box pos, where pos is from 0 to n - 1. The values after it move one step left. Then n goes down by 1.

<!-- code: ch02/12_delete_position.cpp predict -->

**Cost:** n - pos - 1 moves, O(n) at worst.

### Arrays: strengths, limits and uses

| Strengths | Limits |
|---|---|
| any element is read by index in O(1) | the size is fixed |
| simple to use | insert and delete need shifting |
| no extra memory per element | all elements have one type |
| neighbours sit together in memory | unused boxes are wasted |

Arrays store marks and records, sensor readings, tables and matrices, and the pixels of a picture. Stacks, queues, heaps and hash tables can all be built on them.

## Seeing Big-O with real numbers

Chapter 8 teaches linear and binary search in full. Here you only count their steps: linear search checks one box after another, binary search halves a sorted array.

This program counts how many comparisons each search makes in its worst case, for arrays from 10 to a million elements.

<!-- code: ch02/05_count_steps.cpp predict -->

```
n=10  linear=10  binary=4
n=100  linear=100  binary=7
n=1000  linear=1000  binary=10
n=100000  linear=100000  binary=17
n=1000000  linear=1000000  binary=20
```

A million elements, and binary search needs just 20 looks. Each look halves what's left, and you can only halve a million about 20 times before you reach 1. That count is log₂ n, so binary search is **O(log n)**.

> **Definition:** **log₂ n** (log base 2 of n) is how many times you can halve n before you reach 1. log₂ 8 = 3 because 8 → 4 → 2 → 1, and log₂ 1,000,000 is about 20. It appears whenever an algorithm halves the problem at every step.

<!-- anim: ds-race -->

## Big-O, Big-Ω and Big-Θ

> **Definition:** An **upper bound** is a limit the cost never goes above; a **lower bound** is a limit it never goes below. Big-O gives an upper bound, Big-Ω a lower bound, and Big-Θ both at once. Think of saying a trip takes at most, at least, or about a certain time.

Big-O is the one everyone talks about, but it has two partners. Each one answers a different question about the same algorithm.

| Notation | Read it as | It tells you | Linear search |
|---|---|---|---|
| **O** (Big-O) | "at most" | an upper bound: it never grows faster than this | O(n): never more than n checks |
| **Ω** (Big-Omega) | "at least" | a lower bound: it never grows slower than this | Ω(1): never fewer than 1 check |
| **Θ** (Big-Theta) | "exactly like" | a tight bound: O and Ω agree | its worst case is Θ(n) |

Think of your phone's battery estimate: "at most 2 hours" (O), "at least 1 hour" (Ω). When both say the same thing, "about 2 hours", that's Θ.

The same algorithm can behave differently on different inputs, so we also talk about cases:

- **Best case:** the luckiest input. Linear search finds the target in the first box: 1 check.
- **Average case:** a typical input. The target is somewhere in the middle: about n/2 checks, which still grows like n.
- **Worst case:** the unluckiest input. The target isn't there: n checks.

When people say "linear search is O(n)", they mean its worst case. Interviews and online judges care about the worst case, because the judge will try the input that hurts most.

<!-- anim: ds-cases -->

## Reading the cost from the code

You can find the cost of a program by looking at its loops.

| Shape in the code | Rule | Cost |
|---|---|---|
| a simple statement | does not depend on n | O(1) |
| one loop of n turns | turns × cost of the body | O(n) |
| two loops one after another | add, keep the bigger | O(n) |
| a loop inside a loop | multiply | O(n²) |
| if / else | take the costlier branch | the bigger one |
| halving what is left | count the halvings | O(log n) |

### Counting loop steps

> **Definition:** **Program analysis** means counting how many steps the code takes as n grows. You count the loops and ignore the speed of the computer.

<!-- code: ch02/14_loop_rules.cpp predict -->

**Cost:** n = 4 gives 4, 8, 16, 6 and 2 steps. Try n = 8 and compare.

> **Definition:** **Simplifying rules** make a cost shorter. Drop constants: O(5n) is O(n). In a sum keep the biggest term: O(n² + n) is O(n²). If f is O(g) and g is O(h), then f is O(h). Costs of nested parts multiply.

> **Definition:** **Little-o** is a strict upper bound: f is o(g) when f grows more slowly than g, never equally fast. n is o(n²). n is O(n) but it is not o(n).

**A faster computer or a better algorithm?** Buy a computer 10 times faster. In the same hour an O(n) program handles 10 times more input. An O(n²) program handles only about 3 times more. An O(2ⁿ) program handles about 3 more values. The better algorithm wins.

> **Definition:** Some programs have **two inputs** of different sizes, such as P pixels and C colours. Keep both letters: counting every pixel and then printing every colour costs O(P + C).

### More ideas from algorithm analysis

> **Definition:** A **model of computation** is the simple computer we imagine while counting. It runs one instruction at a time, each simple instruction takes one time unit, and memory is large enough.

> **Definition:** **Worst case** is the cost for the hardest input, **best case** for the easiest, and **average case** over typical inputs. These are about which input you pick. Big-O, Ω and Θ are about the kind of bound.

> **Definition:** **Amortized analysis** averages the cost over a long run of operations. A `vector` sometimes copies everything when it grows, yet one `push_back` costs O(1) on average over many calls.

> **Definition:** The **upper bound of a problem** is the cost of the best algorithm known for it. The **lower bound** is a cost that no algorithm can beat. Reading n inputs needs at least n steps.

> **Definition:** An **estimate** is a quick rough calculation. Pick what matters, write a formula, put numbers in. At 100 million simple steps a second, n = 10000 in an O(n²) program takes about 1 second.

> **Definition:** The **space/time trade-off**: you can often make a program faster by using more memory, such as a table of answers, or save memory by doing more work.

## The complexity ladder

These are the complexities you'll meet again and again, from the slowest growing to the fastest growing:

| Complexity | Name | Typical code | n = 1,000 means about |
|---|---|---|---|
| O(1) | constant | `a[i]`, a formula | 1 step |
| O(log n) | logarithmic | binary search, halving | 10 steps |
| O(n) | linear | one loop | 1,000 steps |
| O(n log n) | linearithmic | good sorting (merge sort) | 10,000 steps |
| O(n²) | quadratic | a loop inside a loop | 1,000,000 steps |
| O(n³) | cubic | three nested loops | 1,000,000,000 steps |
| O(2ⁿ) | exponential | trying every subset | more than the atoms in the universe |
| O(n!) | factorial | trying every order | even more |

Here's each shape as real code, counting its own steps:

<!-- code: ch02/06_growth.cpp predict -->

Every time n doubles, the log count goes up by just 1, the n count doubles, and the n² count goes up 4 times. That's the whole idea of the ladder.

<!-- anim: ds-bigo -->

Two quick rules for reading code:

- Loops **one after another** add up: a loop over n, then a loop over m, is O(n + m).
- Loops **inside each other** multiply: a loop over n with a loop over m inside is O(n × m).

And drop the small stuff: O(2n + 5) is just O(n), and O(n² + n) is just O(n²). Only the fastest-growing part matters once n gets big.

## Space complexity

> **Definition:** **Space complexity** describes how much extra memory a program needs as n grows, not counting the input itself. A few extra variables cost O(1), while a second array as big as the input costs O(n).

Time isn't the only cost. Memory is limited too.

| Code | Extra memory | Space |
|---|---|---|
| sum of an array with one `total` variable | one number | O(1) |
| copying the array into a second array | n numbers | O(n) |
| a 2D table of n × n | n² numbers | O(n²) |

A judge gives you a memory limit too, often 256 MB. One `int` is 4 bytes, so 256 MB holds about 6.4 crore ints. That's plenty for O(n) with n = 10^6, and far too little for an n × n table when n = 10^5.

<!-- extra -->
## Quick quiz

1. Raw facts that can be recorded are called what?
2. Which is not linear: array, stack, tree or queue?
3. Give the formula for the address of A[i].
4. What does reading A[i] cost?
5. What does inserting at the beginning of an array cost?
6. What must be true before binary search?
7. What is the worst case of binary search?
8. Which sort is O(n log n) in every case: bubble, insertion, merge or selection?
9. Which can grow while the program runs: an array or a linked list?

**Answers:** (1) data, (2) tree, (3) base + i × size, (4) O(1), (5) O(n), (6) the array is sorted, (7) O(log n), (8) merge sort, (9) a linked list.

<!-- /extra -->
<!-- extra -->
## How to attack a new problem

When a problem looks new, run the same five steps every time:

1. **Understand.** Say the problem in your own words. What goes in, what comes out?
2. **Examples.** Work two small examples by hand, including one edge case.
3. **Brute force.** Write the simplest solution that's definitely correct, even if it's slow. Note its Big-O.
4. **Optimize.** Look at the constraints. If brute force is too slow, ask which property (sorted? small values?) lets you skip work.
5. **Test.** Run your examples and the edge-case checklist.

Here it is on "Two gifts, exact budget" from the practice set. Gift prices are sorted, and you want two gifts that cost exactly k.

1. Understand: is there a pair of different positions whose prices add up to k?
2. Examples: prices `1 3 4 5 8` with k = 9 gives YES (1 + 8 or 4 + 5). Prices `5` with k = 10 gives NO (only one gift).
3. Brute force: try every pair with two loops. That's O(n²): fine for n = 1,000, too slow for n = 100,000.
4. Optimize: the array is sorted. Put one finger on the cheapest gift and one on the most expensive. Sum too small? The only way to grow it is to move the left finger right. Too big? Move the right finger left. Each step moves one finger, so it's O(n).
5. Test: one gift, two equal gifts that make k, negative prices.

> **Definition:** The **two-pointer** technique keeps two indexes into the same array, usually one at each end, and moves them towards each other based on what they see. One pass replaces two nested loops. In the pair-sum problem it works because the array is sorted.

This finger trick will keep coming back in later chapters.

```text
ALGORITHM PairWithSum(a, n, k)     (a is sorted)
  i ← 0
  j ← n - 1
  WHILE i < j
    IF a[i] + a[j] = k
      RETURN true
    ELSE IF a[i] + a[j] < k
      i ← i + 1
    ELSE
      j ← j - 1
    END IF
  END WHILE
  RETURN false
```

<!-- flow: pair-sum -->

<!-- /extra -->
## Where you see this

Your phone's photo gallery is a big array: tap photo 250 and it opens instantly, because it jumps straight to that index. A contacts app finds names starting with "Ra" using binary search on a sorted list. And guessing a number from 1 to 100 with "higher" and "lower" hints never takes more than 7 guesses. That's binary search too.

<!-- extra -->
## Array, vector, or something else?

| | plain array `int a[100]` | `vector<int>` |
|---|---|---|
| size | fixed when you write the code | grows and shrinks |
| `a[i]` | O(1) | O(1) |
| add at end | `a[n] = x; n++;` if there is room | O(1) with `push_back` |
| insert in middle | O(n), shift by hand | O(n) with `insert` |
| knows its size | no | yes, `a.size()` |

Start with a plain array. Switch to `vector` only when the list has to grow or shrink.

<!-- /extra -->
<!-- extra -->
## Pattern cards

> **Pattern:** sorted array + find a value or a position → binary search, O(log n).

> **Pattern:** sorted array + find a pair with a given sum → two pointers from both ends, O(n).

> **Pattern:** "find the biggest / smallest / count" in one pass → keep a running answer while you loop, O(n).

> **Pattern:** loops one after another → add (O(n + m)); loops inside each other → multiply (O(n × m)).

> **Pattern:** n up to 10^5 and your idea has two nested loops → that's O(n²), probably too slow. Look for O(n log n) or O(n).

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- n = 1, and n = 0 if allowed
- the target is the first element, the last element, or missing
- every element is the same
- all negative values (does your "best" start at 0 by mistake?)
- the largest allowed values (does a sum overflow `int`?)

<!-- /extra -->
<!-- extra -->
## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run the edge-case checklist before you submit.

<!-- practice: ch02 -->

<!-- /extra -->