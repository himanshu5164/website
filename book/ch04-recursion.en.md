# Chapter 4: Recursion

## Dolls inside dolls

Open a Russian doll and there's a smaller doll inside. Open that one and there's an even smaller one. You keep doing the same thing, "open the doll", on a smaller doll each time, until you reach the tiny one that doesn't open. Then you stop.

> **Definition:** **Recursion** is solving a problem by solving a smaller version of the same problem first. A **recursive function** is a function that calls itself. Each call works on less data until the answer is obvious.

Your computer's folders work the same way. To find the size of a folder, add the sizes of its files plus the size of each folder inside it, and each of those is worked out the same way.

## The two rules of recursion

Every recursive function needs two parts:

> **Definition:** The **base case** is the smallest version of the problem, small enough to answer directly without calling the function again. The **recursive case** is everything else: it calls the function on a smaller input and uses that answer. Without a base case the calls never stop and the program crashes.

If either part is missing, the function breaks. Without a base case it never stops. Without a smaller input it never gets closer to the base case.

<!-- code: ch04/01_countdown.cpp predict -->

`countdown(3)` prints 3 and calls `countdown(2)`, which prints 2 and calls `countdown(1)`, which prints 1 and calls `countdown(0)`. That one hits the base case, prints Liftoff! and stops.

## Getting an answer back: factorial

5! (read "5 factorial") is 5 × 4 × 3 × 2 × 1 = 120. Notice that 5! = 5 × 4!. The bigger answer is built from the smaller one, which is exactly the shape recursion likes.

<!-- code: ch04/02_factorial.cpp predict -->

### Dry run

`factorial(4)` goes down to the base case first, then the answers come back up:

| step | call | what it does |
|---|---|---|
| 1 | factorial(4) | needs factorial(3), waits |
| 2 | factorial(3) | needs factorial(2), waits |
| 3 | factorial(2) | needs factorial(1), waits |
| 4 | factorial(1) | base case: returns 1 |
| 5 | factorial(2) | gets 1, returns 2 × 1 = 2 |
| 6 | factorial(3) | gets 2, returns 3 × 2 = 6 |
| 7 | factorial(4) | gets 6, returns 4 × 6 = 24 |

The way down (steps 1 to 4) only asks questions. All the multiplying happens on the way back up (steps 5 to 7).

## The call stack

How does the computer remember that factorial(4) is waiting for factorial(3), which is waiting for factorial(2)? It keeps a pile.

> **Definition:** The **call stack** is the pile of function calls that have started but not finished yet. Each call gets its own **stack frame**: a small block of memory holding that call's parameters and local variables. A new call goes on top; when a call returns, its frame is removed and the call below it carries on.

That's why every call of `factorial` has its own `n`. They don't overwrite each other, because each one lives in its own frame.

<!-- flow: call-stack -->

<!-- anim: ds-recursion -->

> **Easy to miss: no base case means a crash.** If the function never reaches its base case, calls keep piling up until the call stack runs out of memory. That crash is called a **stack overflow**, and on a judge it shows up as a runtime error (often exit code 139). The same happens when the recursion is correct but too deep: a few lakh frames can be too many. Check that every path reaches the base case, and that the input really gets smaller on each call.

**Space cost:** recursion isn't free in memory. factorial(n) has n frames on the stack at its deepest point, so its extra space is O(n), even though it never makes an array.

## Recursion on an array

Here's the sum of an array, written recursively. It uses the same idea: the sum of n boxes is the sum of the first n - 1 boxes plus the last box.

<!-- code: ch04/03_sum_array.cpp predict -->

When you write a recursive function, trust it. While writing the line `sum(a, n - 1) + a[n - 1]`, don't try to follow every call in your head. Assume `sum(a, n - 1)` already gives the right answer for the smaller array, and only ask: "if that's true, is my line correct?" If the base case is right and every call is smaller, the whole thing works.

## Fast power: halve each time

To work out 2^10, you could multiply 2 by itself 10 times: O(n). Recursion gives a faster way. 2^10 = 2^5 × 2^5, so work out 2^5 once and square it. And 2^5 = 2^2 × 2^2 × 2, because 5 is odd.

<!-- code: ch04/04_power.cpp predict -->

The exponent halves on every call, so 2^62 takes only 7 calls. That's the same halving you saw in binary search, so fast power is O(log n).

> **Easy to miss:** write `long long half = power(a, b / 2);` and then use `half * half`. If you write `power(a, b / 2) * power(a, b / 2)`, the function calls itself twice per level and the speed-up disappears.

## When recursion explodes: Fibonacci

> **Definition:** The **Fibonacci numbers** start 0, 1, and each next number is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8, 13, ... So fib(n) = fib(n - 1) + fib(n - 2). The first two numbers, 0 and 1, are the base cases.

That rule turns straight into code, but watch the number of calls:

<!-- code: ch04/05_fibonacci.cpp predict -->

The calls grow fast: 1, 3, 5, 9, 15. Change the 5 in the loop to 30 and fib(30) alone takes 26 lakh calls. Draw the calls as a tree and you can see why:

> **Definition:** A **recursion tree** draws every call as a box, with lines down to the calls it makes. The base cases are at the bottom. It shows how many calls happen and which ones repeat.

<!-- anim: fib-tree -->

fib(5) works out fib(2) three separate times, and every one of those does the same work again. Each call makes two more calls, so the tree roughly doubles with every level: O(2ⁿ).

## Recursion with two pointers

The palindrome check from Chapter 3 also fits recursion. A word is a palindrome if its outer letters match and the part inside is a palindrome too.

<!-- code: ch04/06_palindrome_rec.cpp predict -->

The base case is `i >= j`: zero or one letter left, which always reads the same both ways.

## Recursion or a loop?

Anything you can do with a loop, you can do with recursion, and the other way round. Pick the one that's easier to read.

| | loop | recursion |
|---|---|---|
| counting, summing, one pass over an array | easier | works, but uses O(n) stack |
| problems that split into smaller copies of themselves (trees, "try every choice", divide and conquer) | awkward | natural |
| very deep input (n = 10^6) | safe | can overflow the stack |

From Chapter 5 on (merge sort) and especially in trees (Chapter 9), recursion is the natural tool.

<!-- extra -->
## How to attack a new problem

Here's the five-step method on "Climbing the stairs" from the practice set: in how many ways can you climb n stairs taking 1 or 2 at a time?

1. Understand: count the different sequences of 1s and 2s that add up to n.
2. Examples: n = 3 has 3 ways (1+1+1, 1+2, 2+1). n = 1 has 1 way, n = 2 has 2.
3. Brute force: list every sequence. That's what recursion does here.
4. Optimize: look at the last move. It was a 1 (from stair n - 1) or a 2 (from stair n - 2). So ways(n) = ways(n - 1) + ways(n - 2), with base cases ways(1) = 1 and ways(2) = 2. That's Fibonacci again, so it's O(2ⁿ): fine for n = 30, too slow for n = 60.
5. Test: n = 1, n = 2, and the biggest n allowed.

<!-- /extra -->
## Where you see this

The folder size in your file explorer is computed recursively, folder by folder. Undo in a text editor uses a stack, the same structure as the call stack. A chess program thinks "if I move here, then they move there, then I..." by calling the same function for each future move. And merge sort in Chapter 5 sorts a list by splitting it in half and sorting each half recursively.

<!-- extra -->
## Pattern cards

> **Pattern:** the answer for n is built from the answer for n - 1 (factorial, sum, countdown) → recursion with base case at 0 or 1, O(n) time and O(n) stack.

> **Pattern:** the problem can be halved (power, binary search) → call once on half the input, O(log n).

> **Pattern:** two choices at every step (fib, stairs, 0 or 1) → two recursive calls, about O(2ⁿ). Fine for n ≤ 25 or so.

> **Pattern:** "print every possibility" (all binary strings) → recursion that picks one choice, calls itself for the rest, then tries the next choice.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- the smallest input: n = 0 and n = 1 (is your base case right for both?)
- does every call really get smaller? (n - 1, not n)
- the largest n: does the answer fit in `long long`? How deep does the stack get?
- two recursive calls: is the input small enough for O(2ⁿ)?
- recursion on a string: passing `string s` copies it on every call; for big strings use `const string& s`

<!-- /extra -->
<!-- extra -->
## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run the edge-case checklist before you submit.

<!-- practice: ch04 -->

<!-- /extra -->