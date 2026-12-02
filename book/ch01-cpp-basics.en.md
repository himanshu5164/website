# Chapter 1: C++ basics for DSA

## The shopping cart

You add three things to an online cart: a ₹120 notebook, a ₹45 pen and a ₹300 bag. The app shows ₹465 at the bottom before you even blink. Behind that number is a tiny program: it keeps a list of prices, walks through it, and adds each one. Storing values, reading input, repeating a step, keeping a list that can grow: that one small job uses everything in this chapter.

> **Definition:** An **algorithm** is a fixed list of steps that solves a problem, like "start at 0, add each price, show the total". A **program** is an algorithm written in a language the computer can run, such as C++. A recipe is an everyday algorithm: the same steps in the same order give the same dish.

> **Definition:** A **data structure** is a way of arranging data in memory so the operations you need (find, add, remove) are fast. DSA means **data structures and algorithms**. A contacts list and a ticket queue are arranged differently because they do different jobs.

This chapter covers only the C++ you need for data structures and algorithms. New to coding? Go slow and type every example yourself, because typing it is how it sticks. Already know some C++? Skim, but stop at every "Easy to miss" box. Those are the bugs that cost people marks in tests and interviews.

## Algorithm, pseudocode and flowchart

Good programmers plan before they type. First they work out the steps (the algorithm), write them down as pseudocode or draw them as a flowchart, and only then write C++.

### Algorithm

You met the meaning at the start of this chapter: a fixed list of steps that solves a problem. A recipe is an algorithm for cooking. A good algorithm has five properties:

| Property | Meaning |
|---|---|
| Input | it takes zero or more values |
| Output | it gives at least one result |
| Definiteness | every step is clear and has only one meaning |
| Finiteness | it stops after a limited number of steps |
| Effectiveness | every step is simple enough to actually do |

Here is an algorithm in plain steps for finding the bigger of two numbers:

1. Start.
2. Read two numbers, a and b.
3. If a is bigger than b, print a. Otherwise print b.
4. Stop.

### Pseudocode

> **Definition:** **Pseudocode** is an algorithm written in short, code-like English. It has no strict grammar and a computer cannot run it. It is written for people.

| Write | Meaning |
|---|---|
| `START / STOP` | where the algorithm begins and ends |
| `INPUT x` | read a value into x |
| `PRINT x` | show x |
| `x ← 5` | store 5 in x |
| `IF ... ELSE ... END IF` | choose one of two paths |
| `FOR ... END FOR` | repeat a known number of times |
| `WHILE ... END WHILE` | repeat as long as a condition is true |
| `RETURN x` | hand back the answer |

Pseudocode for adding the numbers from 1 to n:

```text
ALGORITHM SumToN
START
  INPUT n
  sum ← 0
  i ← 1
  WHILE i ≤ n
    sum ← sum + i
    i ← i + 1
  END WHILE
  PRINT sum
STOP
```

### Flowchart

> **Definition:** A **flowchart** is a picture of an algorithm. Each step is a shape, and arrows show which step comes next. It lets you follow the path of a program with your finger before writing any code.

<!-- flow: symbols -->

| Shape | Name | Used for |
|---|---|---|
| rounded box | Start / Stop | the first and last step |
| slanted box | Input / Output | reading and printing |
| rectangle | Process | calculating or storing a value |
| diamond | Decision | a yes or no question; two arrows leave it |
| arrow | Flow line | the order of the steps |

Every algorithm is built from three patterns: sequence, decision and loop.

**Sequence: one step after another**

```text
ALGORITHM AddTwo
START
  INPUT a, b
  sum ← a + b
  PRINT sum
STOP
```

<!-- flow: sequence -->

**Decision: choose a path**

```text
ALGORITHM Bigger
START
  INPUT a, b
  IF a > b
    PRINT a
  ELSE
    PRINT b
  END IF
STOP
```

<!-- flow: decision -->

**Loop: repeat steps**

This is the `SumToN` pseudocode from above. The arrow that goes back to the diamond is the loop.

<!-- flow: loop -->

### From plan to code

Now the same loop in C++. Compare it with the pseudocode line by line:

```cpp
int n;
cin >> n;
int sum = 0;
int i = 1;
while (i <= n) {
    sum = sum + i;
    i = i + 1;
}
cout << sum << "\n";
```

| Tool | Looks like | Best for |
|---|---|---|
| Algorithm | numbered steps in plain words | thinking the problem through |
| Pseudocode | short code-like lines | planning before coding, interviews |
| Flowchart | shapes and arrows | seeing branches and loops |
| Program | C++ | running it on a computer |

From here on, every program in this book comes with its algorithm in pseudocode just before the code.

## Your first program

> **Definition:** C++ code is just text. A **compiler** (like g++) translates it into a program the computer can run. This step is called **compiling**, and the program runs only after it compiles without errors.

<!-- code: ch01/01_hello.cpp predict -->

Line by line:

- `#include <iostream>` brings in the tools for input and output (`cin` and `cout`).
- `using namespace std;` lets you write `cout` instead of `std::cout`. It's fine in your own `.cpp` files. Skip it in header files later on.
- `int main()` is where the program starts. `return 0;` tells the system "done, no problems".
- `cout << ... << "\n";` prints values. `"\n"` moves to a new line.

> **Guess first.** Here's a habit that helps a lot: before you run a program, guess what it will print. If you're right, great. If not, you've just found the exact idea to look at again. On the website, the runner asks for your guess and checks it for you.

## Variables and types

> **Definition:** A **variable** is a named box in memory that holds one value, like `seats` holding 72. Its **data type** (or just **type**) decides what kind of value fits in the box and how big the box is. You can change the value in the box later, but not its type.

| Type | Holds | Example | Range (roughly) |
|---|---|---|---|
| `int` | whole numbers | `int seats = 72;` | -2.1 × 10^9 to 2.1 × 10^9 |
| `long long` | big whole numbers | `long long views = 7140000000;` | -9.2 × 10^18 to 9.2 × 10^18 |
| `double` | decimals | `double price = 199.50;` | about 15 correct digits |
| `char` | one character | `char grade = 'A';` | one letter, digit or symbol |
| `bool` | true or false | `bool is_open = true;` | prints as 1 or 0 |
| `string` | text | `string city = "Pune";` | any length |

<!-- anim: types-boxes -->

<!-- code: ch01/02_variables.cpp predict -->

> **Easy to miss: integer overflow.** `int a = 100000; int b = a * a;` does not give 10,000,000,000. The real answer is too big for an `int`, so you get garbage, and C++ won't warn you while the program runs. When a problem says values go up to 10^9 and you multiply or add them, store them in `long long` from the start, like `long long a = 100000;`. Then `a * a` fits.

## Reading input and repeating steps

> **Definition:** **Input** is the data a program reads, here with `cin`. **Output** is what it prints, here with `cout`. A calculator takes your numbers as input and shows the total as output.

Coding sites give you input in a fixed shape. Here the first line says how many numbers are coming, and the second line has them.

```
5
10 20 30 40 50
```

This program reads that input and prints the sum:

<!-- code: ch01/03_input_sum.cpp -->

`cin >> n;` reads one value and skips spaces and new lines on its own. So it doesn't matter whether the numbers arrive on one line or five.

> **Definition:** A **loop** repeats the same block of code again and again. Each round is called an **iteration**. A `for` loop is the usual way to repeat something a fixed number of times.

A `for` loop has three parts: start (`int i = 0`), keep going while (`i < n`), and step (`i++`). It runs the body exactly `n` times, with `i` going 0, 1, 2 and so on up to `n - 1`. Counting from 0 matters, because arrays and vectors count from 0 too.

> **Definition:** A **condition** is a question whose answer is true or false, like `i < n` or `a == b`. `if` runs its block only when the condition is true. An `else` block runs when the condition is false.

`if (condition) { ... } else { ... }` picks one of two paths. You'll see it in almost every program from here on.

## Functions: a photocopy or the original

> **Definition:** A **function** is a named piece of code you can call again and again. The values you send in are its **parameters** (the names inside the function) or **arguments** (the actual values in the call). The value it sends back with `return` is its **return value**.

How you pass a value into a function decides whether the function can change your copy.

Think of your notebook. Give a friend a photocopy, and whatever they scribble stays on the photocopy. Hand over the original, and their scribbles are now in your notebook. In C++, passing a value normally gives a photocopy. Adding `&` hands over the original. That's called a reference.

> **Definition:** **Pass by value** gives the function a copy, so changes stay inside the function. **Pass by reference** (`int& x`) gives the function the original variable under another name, so changes reach the caller. That other name is a **reference**.

<!-- anim: copy-vs-ref -->

<!-- code: ch01/04_functions_refs.cpp predict -->

Use a reference when the function has to change the caller's variable (like `swap_values`), or when the function must hand back more than one change.

## vector: a list that can grow

> **Definition:** A **vector** is a list of values of the same type that can grow and shrink while the program runs. Like an array, its elements have indexes from 0. Use it when you do not know in advance how many values will come.

A plain array has a fixed size. A `vector` grows when you `push_back` and shrinks when you `pop_back`. Plain arrays come in Chapter 2, and they are what you'll use most of the time. Reach for `vector` only when the list really has to grow or shrink, like a shopping cart where items get added.

<!-- code: ch01/05_vectors.cpp predict -->

| You want to | Write |
|---|---|
| make a vector of 5 zeros | `vector<int> a(5);` |
| make a vector with values | `vector<int> a = {3, 1, 4};` |
| add at the end | `a.push_back(9);` |
| remove from the end | `a.pop_back();` |
| number of elements | `a.size()` |
| first / last element | `a[0]` / `a.back()` |
| visit every element | `for (int x : a) { ... }` |

> **Easy to miss: index out of range.** `a[a.size()]` is one step past the end. C++ won't stop you. The program might print garbage or crash with a segmentation fault. The last valid index is always `a.size() - 1`.

## Reading input like an online judge

> **Definition:** A **test case** is one complete input for a problem, with its expected output. A judge runs your program on many test cases and marks it correct only if every one matches. Good test cases include the smallest and biggest inputs allowed.

Many problems pack several test cases into one input. The first line is `T`, the number of test cases, and then each test case follows.

```
3
4 9
-2 -7
5 5
```

For each test case, this program prints the bigger of the two numbers:

<!-- code: ch01/06_test_cases.cpp predict -->

`for (int test = 1; test <= t; test++)` runs the body once for each test case.

> **Note:** when the input has hundreds of thousands of numbers, add these two lines at the top of `main` to make `cin` and `cout` much faster: `ios::sync_with_stdio(false);` and `cin.tie(nullptr);`. After that, don't mix `cin` with `scanf` in the same program.

## When the compiler complains

> **Definition:** A **compile error** is a mistake the compiler finds before the program runs, like a missing `;`. A **runtime error** happens while the program is running, like reading outside an array, and the program crashes or prints garbage. A third kind, a logic error, runs without complaint but gives the wrong answer.

Everyone sees these errors, so don't panic when you do. The website's runner translates them for you. Here are the four you'll meet first.

| The compiler says | It means | Fix |
|---|---|---|
| `expected ';' before ...` | A line before this one is missing its semicolon. | Add `;` at the end of the previous line. |
| `'x' was not declared in this scope` | You used a name C++ hasn't seen, often a typo or a missing `#include`. | Check the spelling, declare the variable, or add the header. |
| `no match for 'operator<<'` | You tried to `cout` something C++ can't print directly, like a whole vector. | Print it with a loop. |
| `Segmentation fault` / exit code 139 | While running, the program touched memory it doesn't own, usually an index out of range. | Check every `a[i]`: is `i` between 0 and `size() - 1`? |

Read the first error only. The later ones are often caused by the first and disappear once you fix it.

## Where you see this

The cart total is a loop with a running sum. A step counter adds today's steps to a list with `push_back`. A login screen checks `if (password == saved)`. A payments app uses `long long` (or keeps paise in a `long long`), because the money across all its users would overflow an `int`.

## Pattern cards

> **Pattern:** values up to 10^9 and you add or multiply them → use `long long`.

> **Pattern:** the input starts with T → loop T times: `for (int test = 1; test <= t; test++)`.

> **Pattern:** a function must change the caller's variable → pass by reference (`int& x`).

## Edge-case checklist

Before you submit any solution, test it with:

- the smallest input (n = 1, or n = 0 if the problem allows it)
- negative numbers
- the largest values in the constraints (does anything overflow?)
- all values equal

## Practice

Write each solution from a blank file before you look at any hint. On the website, the judge runs your code on hidden tests and shows you the first one that fails. Hints come in three levels: a nudge, the approach, then the code. Only open the next level when you're really stuck.

<!-- practice: ch01 -->
