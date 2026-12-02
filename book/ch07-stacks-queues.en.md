# Chapter 7: Stacks and queues

## The Back button and the ticket line

Open three web pages, then press Back. You return to the page you saw last. At a ticket counter it is the other way round: the person who came first is served first. These two rules give two data structures.

> **Definition:** A **stack** is a list where you add and remove at one end only, called the **top**. The last value added is the first one out, which is called **LIFO** (last in, first out). A pile of plates works this way.

> **Definition:** A **queue** is a list where you add at the back and remove from the front. The first value added is the first one out, called **FIFO** (first in, first out). A ticket line works this way.

## Part 1: Stack (last in, first out)

## Stack as an ADT

> **Definition:** The operations of a stack are **push** (add on top), **pop** (remove the top), **peek** (read the top) and **isEmpty**. Each one takes O(1) time. How the values are stored is a separate choice.

> **Definition:** **Overflow** means pushing onto a full stack. **Underflow** means popping from an empty one. A correct program checks for both.

## A stack in an array

<!-- flow: stack-parts -->

<!-- anim: ds-stack -->

<!-- code: ch07/01_stack_array.cpp predict -->

Only the number `top` changes on a pop. The old value stays in its box until a later push writes over it.

> **Most learners get stuck here: popping an empty stack.** When `top` is -1, `s[top]` is outside the array. Check `top >= 0` before every pop.

**Cost:** push, pop and peek are O(1). The array fixes the biggest size.

## Application: matching brackets

<!-- code: ch07/02_brackets.cpp predict -->

> **Most learners get stuck here: counting is not enough.** `([)]` has one of each bracket, but the pairs cross. Only a stack remembers which bracket must close next.

## A stack made from a linked list

<!-- flow: stack-linked -->

The head of a linked list is a natural top: adding and removing there is O(1), and there is no fixed size.

<!-- code: ch07/03_stack_list.cpp predict -->

| | Array stack | Linked-list stack |
|---|---|---|
| size | fixed | grows while memory lasts |
| extra memory | unused boxes | one pointer per value |
| push and pop | O(1) | O(1) |

## Two stacks in one array

> **Definition:** **Multiple stacks** are two or more stacks sharing the same array. With two, one grows from the left end and the other from the right end. Space one stack does not use stays free for the other.

<!-- flow: two-stacks -->

<!-- anim: ds-twostack -->

<!-- code: ch07/04_two_stacks.cpp predict -->

> **Most learners get stuck here: the full test.** The array is full when `left + 1 == right`, not when one stack reaches the middle.

## Infix, prefix and postfix

> **Definition:** In **infix** form the operator sits between its numbers: `2 + 3`. In **postfix** form it comes after them: `2 3 +`. In **prefix** form it comes before them: `+ 2 3`.

Postfix needs no brackets and no rules about which operator goes first. A computer can work it out with one stack in one pass.

### Evaluating postfix

<!-- code: ch07/05_postfix_value.cpp predict -->

Scroll to watch the stack work through `2 3 * 4 +`.

<!-- flow: postfix-eval -->

<!-- anim: ds-postfix -->

> **Most learners get stuck here: the order of the two numbers.** The first pop gives the **second** number. For `9 2 -` you must compute 9 - 2, not 2 - 9.

### Converting infix to postfix

> **Definition:** The **precedence** of an operator says how strongly it binds. `*` and `/` come before `+` and `-`. The converter uses it to decide which waiting operator goes out first.

<!-- anim: ds-infix -->

<!-- code: ch07/06_infix_to_postfix.cpp predict -->

### Dry run

`(2+3)*4-5`:

| read | operator stack | postfix so far |
|---|---|---|
| ( | ( | |
| 2 | ( | 2 |
| + | ( + | 2 |
| 3 | ( + | 23 |
| ) | empty | 23+ |
| * | * | 23+ |
| 4 | * | 23+4 |
| - | - | 23+4* |
| 5 | - | 23+4*5 |
| end | empty | 23+4*5- |

### Rules for infix to postfix

| Rule | When you read | Do this |
|---|---|---|
| 1 | an operand (letter or number) | add it to the output at once |
| 2 | `(` | push it on the stack |
| 3 | `)` | pop to the output until `(`, then throw both brackets away |
| 4 | an operator, and the stack is empty or has `(` on top | push it |
| 5a | an operator stronger than the top | push it |
| 5b | an operator weaker than the top | pop the top to the output, then compare again |
| 5c | an operator equal to the top, left to right | pop the top, then compare again |
| 5d | an operator equal to the top, right to left (`^`) | push it |
| 6 | the end of the expression | pop everything to the output |

| Operator | Strength | Associativity |
|---|---|---|
| `^` | highest | right to left |
| `*` `/` | middle | left to right |
| `+` `-` | lowest | left to right |

> **Definition:** **Associativity** decides which of two equal operators works first. `A - B - C` means (A - B) - C, so it is left to right. `A ^ B ^ C` means A ^ (B ^ C), so it is right to left.

### All the rules in one program

> **Definition:** An **operand** is a value, such as `K` or `5`. An **operator** is a sign that works on values, such as `+` or `^`.

<!-- code: ch07/14_infix_rules.cpp predict -->

**Cost:** O(n): each symbol is pushed and popped at most once.

Try by hand: `A^B^C` gives `ABC^^`, and `a*(b+c)/d` gives `abc+*d/`.

### Overflow and underflow

> **Definition:** **Overflow** means adding to a structure that is already full. **Underflow** means removing from a structure that is empty. A good program checks for both before it touches the array.

| Structure | Overflow when | Underflow when |
|---|---|---|
| stack in an array | top = SIZE - 1 | top = -1 |
| simple queue in an array | rear = SIZE - 1 | front > rear |
| linked stack or queue | memory runs out | there is no node |

### Stack: overflow and underflow

> **Definition:** A **stack overflow** is a push on a full stack. A **stack underflow** is a pop on an empty stack.

<!-- code: ch07/12_stack_overflow.cpp predict -->

**Cost:** each check is O(1).

### Queue: overflow and underflow

> **Definition:** A **queue overflow** is an enqueue when the rear is at the last box. A **queue underflow** is a dequeue on an empty queue.

<!-- code: ch07/13_queue_overflow.cpp predict -->

**Cost:** each check is O(1). A simple queue wastes the boxes before front; a circular queue reuses them.

## Stacks and recursion

Every function call is pushed on the **call stack** and popped when it returns, as you saw in Chapter 4. Any recursion can be rewritten with a loop and your own stack. A recursion that never reaches its base case overflows that stack.

## Part 2: Queue (first in, first out)

## Queue as an ADT

> **Definition:** The operations of a queue are **enqueue** (add at the back), **dequeue** (remove from the front), **front** (read the front value) and **isEmpty**. Each can be done in O(1).

## A queue in an array

<!-- anim: story-queue -->

<!-- flow: queue-parts -->

<!-- anim: ds-queue -->

<!-- code: ch07/07_queue_array.cpp predict -->

The front boxes are never used again, so a long-running queue runs out of room even when it holds few values.

### Queue made from a linked list

> **Definition:** A **linked queue** keeps its values in nodes, with a `front` pointer and a `rear` pointer. It grows one node at a time, so it is never full. **Enqueue** adds at the rear, **dequeue** removes from the front, and **peek** reads the front.

<!-- code: ch07/11_queue_list.cpp predict -->

**Cost:** enqueue, dequeue and peek are O(1). display is O(n).

## Circular queue

> **Definition:** A **circular queue** treats the array as a circle: after the last box comes box 0. The remainder operator `%` does the wrapping. Boxes freed at the front are used again.

<!-- flow: circular-queue -->

<!-- anim: ds-cqueue -->

<!-- code: ch07/08_circular_queue.cpp predict -->

> **Most learners get stuck here: empty or full?** With only `front` and `rear`, both cases look the same. Keeping a `count` makes them different.

A queue can also be built from a linked list: add at a `tail` pointer and remove at the `head`. Both are O(1).

## Deque

> **Definition:** A **deque** (double-ended queue, said "deck") lets you add and remove at both ends. It can work as a stack or as a queue. C++ has it in `<deque>`.

<!-- flow: deque -->

<!-- anim: ds-deque -->

<!-- code: ch07/09_deque.cpp predict -->

> **Definition:** An **input-restricted deque** allows insertion at one end only, but deletion at both ends.

> **Definition:** An **output-restricted deque** allows deletion at one end only, but insertion at both ends.

## Priority queue

> **Definition:** In a **priority queue** each value has a priority, and the highest priority leaves first, whatever the arrival order. A hospital treats the most urgent patient first.

<!-- flow: pqueue -->

<!-- anim: ds-pqueue -->

<!-- code: ch07/10_priority_queue.cpp predict -->

> **STL way:** `<stack>` has `push`, `pop` and `top`. `<queue>` has `queue` and `priority_queue`, which stores a heap and removes the biggest in O(log n). Chapter 10 builds that heap.

## Where queues and stacks appear

| Stack | Queue |
|---|---|
| Undo in an editor | printer jobs |
| Back button | requests waiting for a server |
| function calls | breadth-first search (Chapter 11) |

<!-- extra -->
## Quick quiz

1. Which order does a stack follow?
2. What is stack overflow?
3. What is underflow?
4. What does top = -1 mean?
5. Which stack has no fixed size limit?
6. Where does push happen in a linked stack?
7. How do two stacks share one array?
8. Convert A + B * C to postfix.
9. Convert (A + B) * (C - D) to postfix.

**Answers:** (1) last in, first out, (2) a push on a full stack, (3) removing from an empty structure, (4) the stack is empty, (5) the linked-list one, (6) at the head, (7) from opposite ends, growing toward each other, (8) `ABC*+`, (9) `AB+CD-*`.

<!-- /extra -->
<!-- extra -->
## How to attack a new problem

The five-step method on "Next taller person" from the practice set: for each value, find the first bigger one to its right.

1. Understand: n values in, n answers out, -1 when nothing bigger follows.
2. Examples: `4 5 2 25` gives `5 25 25 -1`.
3. Brute force: for each value scan to the right. O(n²), too slow for 10^5.
4. Optimize: walk from the right and keep a stack of possible answers. Each value is pushed and popped once: O(n).
5. Test: falling values, rising values, equal values.

<!-- /extra -->
## Where you see this

Your browser's Back button, Ctrl+Z, a printer queue and the line of messages waiting to be sent are all stacks or queues. Compilers use stacks to check brackets and to work out expressions.

<!-- extra -->
## Pattern cards

> **Pattern:** "most recent", "undo", "matching pairs" → stack.

> **Pattern:** "in arrival order", "take turns" → queue.

> **Pattern:** "next bigger" or "next smaller" for every value → a stack, O(n).

> **Pattern:** "most urgent first", "largest first" again and again → priority queue.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- pop or dequeue on an empty structure
- push or enqueue on a full array
- a single value
- a circular queue that wraps more than once
- brackets that start with a closing one, or never close
- the order of numbers for `-` and `/`

<!-- /extra -->
<!-- extra -->
## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run your edge-case checklist before you submit.

<!-- practice: ch07 -->

<!-- /extra -->