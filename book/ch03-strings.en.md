# Chapter 3: Strings

## A name that reads both ways

Write NITIN on a card and hold it up to a mirror. Read it from the right and you still get NITIN. Names like that are called palindromes, and checking for one is a classic first string problem.

> **Definition:** A **string** is a sequence of characters stored one after another, like an array of letters. Each character has a position called its **index**, starting from 0. The number of characters is the string's **length**.

| index | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| letter | N | I | T | I | N |

`name[0]` is N and `name[4]` is N. Everything you learned about arrays in Chapter 2 works here too: jump to any letter in one step, loop over all of them, use two fingers from both ends.

## A string is a row of characters

> **Definition:** A **character** (`char` in C++) holds exactly one symbol: a letter, a digit, a space or a sign. You write it in single quotes: `'a'`, `'7'`, `'?'`. A **string** holds many characters, written in double quotes: `"hello"`. So `'a'` is a character, while the same letter in double quotes is a string.

C++ gives you a `string` type (add `#include <string>`). Unlike a plain array, a string knows its own length: `s.size()`.

<!-- code: ch03/01_basics.cpp predict -->

The last letter is `name[n - 1]`, not `name[n]`. With 4 letters the indexes are 0 to 3, so `name[4]` is outside the string. That's the same off-by-one trap as with arrays.

| you want | write |
|---|---|
| how many characters | `s.size()` |
| one character | `s[i]` |
| join two strings | `s + t` |
| add at the end | `s += c` or `s += "text"` |
| same text? | `s == t` |
| dictionary order | `s < t` (`"apple" < "banana"`) |

> **Definition:** **Concatenation** means joining strings end to end. `"Piya" + " Sharma"` gives `"Piya Sharma"`. The order matters: joining ab and cd gives abcd, not cdab.

> **Easy to miss: two kinds of quotes.** Double quotes make a string: `"R"`. Single quotes make one character: `'R'`. Writing `'Riya'` with single quotes is an error, and `s[0] == "R"` doesn't compile, because `s[0]` is a character and `"R"` is a string.

<!-- flow: string-mem -->

## Characters are numbers

> **Definition:** The **ASCII code** of a character is the number the computer stores for it. Every character has one: `'A'` is 65, `'a'` is 97, `'0'` is 48, and a space is 32. Letters are numbered in order, so `'b' - 'a'` gives 1.

The codes run in order. Capital letters go from 65 (`'A'`) to 90 (`'Z'`), small letters from 97 (`'a'`) to 122 (`'z'`), and digits from 48 (`'0'`) to 57 (`'9'`).

<!-- anim: ds-chars -->

Because characters are numbers, you can do maths with them:

<!-- code: ch03/02_chars_numbers.cpp predict -->

Two tricks from this program come up again and again:

- `c - 'a'` turns a small letter into its place in the alphabet: `'a'` → 0, `'b'` → 1, ... `'z'` → 25. You'll use it as an array index in a minute.
- `c - 'a' + 'A'` turns a small letter into its capital. The gap between `'a'` and `'A'` is 32 for every letter, so this works for all 26.

The same idea turns a digit character into its value: `'7' - '0'` is 7.

## Reading strings

> **Definition:** **Whitespace** means the characters you can't see: space, tab and newline (the Enter key). They still count as characters in a string. `cin >> word` stops reading at whitespace.

`cin >> s` reads one word. It skips whitespace at the start and stops at the next whitespace, so if the input is `Riya Sharma`, `s` gets only `Riya`. To read a whole line, spaces and all, use `getline(cin, s)`.

> **Easy to miss: getline after cin.** After `cin >> n;` the Enter key you pressed is still waiting in the input. A `getline` right after it reads that empty leftover and gives you `""`. Put `cin.ignore();` between them to throw the leftover Enter away.

## Palindrome: two fingers from both ends

> **Definition:** A **palindrome** is a string that reads the same forwards and backwards, like `madam`, `racecar` or `nitin`. In index terms: `s[i] == s[n - 1 - i]` for every i. To check one, compare the two ends and move inwards.

Put one finger on the first letter and one on the last. If they differ, it's not a palindrome and you can stop. If they match, move both fingers one step inwards. When the fingers meet, every pair has matched.

> **Definition:** The **two-pointer** technique keeps two indexes into the same data, usually one at each end, and moves them towards each other. "Pointer" here just means an int index like `i` or `j`, not a C++ pointer. Checking a palindrome this way takes one pass.

<!-- anim: ds-palindrome -->

<!-- code: ch03/03_palindrome.cpp predict -->

### Dry run

`is_palindrome("racecar")`:

| step | i | j | s[i] | s[j] | match? |
|---|---|---|---|---|---|
| 1 | 0 | 6 | r | r | yes |
| 2 | 1 | 5 | a | a | yes |
| 3 | 2 | 4 | c | c | yes |
| 4 | 3 | 3 | | | i < j is false: stop, return true |

The middle letter `e` never gets compared, and it doesn't need to be: it's its own mirror.

**Cost:** about n / 2 comparisons, so O(n) time. The two fingers are just two ints, so the extra space is O(1).

## Counting letters with 26 boxes

"listen" and "silent" use exactly the same letters.

> **Definition:** Two words are **anagrams** if one is made by rearranging all the letters of the other, using each letter the same number of times. `listen` and `silent` are anagrams. `aab` and `abb` are not: both use a and b, but not the same number of times.

To check, you don't care about order, only about how many times each letter appears.

> **Definition:** The **frequency** of a letter is how many times it appears. An array that keeps the frequency of every letter is called a **frequency array** (or count array). For small letters it needs only 26 boxes: box `c - 'a'` counts the letter `c`.

So keep 26 counters, one per letter, in a plain array: `int count[26]`. The counter for letter `c` is `count[c - 'a']`. Count up for the first word and down for the second. If every counter ends at 0, the letters balance out.

<!-- anim: ds-letters -->

<!-- code: ch03/04_anagram.cpp predict -->

**Cost:** one pass over the words plus 26 checks, so O(n) time. The extra space is 26 ints whether the words have 6 letters or 6 lakh, so it's O(1).

This "array of 26 counters" trick is one of the most useful in string problems: counting letters, finding the first letter that doesn't repeat, checking whether one word can be built from another.

## Compressing repeats

Your friend texts "hiiiiii". In short form that's h1i6: each letter, then how many times it repeats in a row.

> **Definition:** A **run** is a block of the same character repeated back to back, like `aaa` in `aaabcc`. **Run-length encoding** writes each run as the character followed by the run's length, so `aaabcc` becomes `a3b1c2`. It saves space only when the runs are long.

<!-- code: ch03/05_compress.cpp predict -->

There are two loops, one inside the other, so you might expect O(n²). Look at `i` though. The inner loop moves `i` forward, and nothing ever moves it back. Across the whole run `i` goes from 0 to n once, so the total work is O(n).

> **Easy to miss:** don't count loops, count how far the index travels. Two nested loops sharing one index that only moves forward add up to O(n).

## Finding a word in a text

Ctrl+F finds a word inside a page.

> **Definition:** A **substring** is a part of a string made of characters that sit next to each other. `cat` is a substring of `the cat sat`. `cst` is not, because those letters aren't side by side. Finding where a substring appears is called **string matching**.

The simplest way to do it: try every place where the word could start, and compare letter by letter.

<!-- code: ch03/06_find_word.cpp predict -->

The outer loop tries up to n starting places, and the inner loop compares up to m letters at each one. That's O(n × m) in the worst case. For normal text the inner loop usually stops after a letter or two, so it runs much faster than that.

> **Later:** `text.find(word)` does this for you. It returns the index, or `string::npos` when the word isn't there.

## The hidden copy in `s = s + c`

These two lines look the same, but they're not:

```cpp
result = result + c;   // builds a brand-new string, then copies it into result
result += c;           // adds c at the end of result
```

`result + c` makes a whole new string each time. If `result` already has 50,000 letters, all 50,000 get copied just to add one more. Do that in a loop of n letters and the copies add up to O(n²). `result += c` adds to the end without copying, so the same loop stays O(n). When you build a string inside a loop, use `+=`.

## How to attack a new problem

Here's the five-step method from Chapter 2 on "Same letters?" from the practice set: are two words anagrams?

1. Understand: can the letters of the first word be rearranged to make the second, using every letter?
2. Examples: `listen silent` gives YES. `aab abb` gives NO: same length and same set of letters, but different counts.
3. Brute force: try every rearrangement of the first word. For 10 letters that's 3,628,800 of them (10!). Far too slow.
4. Optimize: order doesn't matter, only counts. Count each letter with `int count[26]`: O(n).
5. Test: different lengths, one letter each, a letter that appears twice in one word and once in the other.

## Where you see this

Your phone's autocorrect compares what you typed with dictionary words, letter by letter, and suggests the closest one. Ctrl+F in a browser is the word search from this chapter. Chat apps squeeze repeated data the way compress does, and a password checker scans your password character by character to see if it has a capital letter, a digit and a symbol.

## Pattern cards

> **Pattern:** check something from both ends (palindrome, reverse) → two fingers, i from the left and j from the right, O(n).

> **Pattern:** "same letters", "how many times", "first one that doesn't repeat" → `int count[26]` with index `c - 'a'`, O(n).

> **Pattern:** runs of the same character → an inner loop that moves the same index forward. Still O(n).

> **Pattern:** building an answer string in a loop → `result += c`, never `result = result + c`.

## Edge-case checklist

- a string of length 1, and the empty string `""` if allowed
- even length (`abba`) and odd length (`madam`)
- every letter the same (`aaaa`)
- capital letters when you expected small ones (does `c - 'a'` go negative?)
- spaces in the input (`cin >>` stops at the first one)
- a count of 10 or more when you print counts (two digits, not one)

## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run the edge-case checklist before you submit.

<!-- practice: ch03 -->
