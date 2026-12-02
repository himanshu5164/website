# Chapter 7: Stacks aur queues

## Back button aur ticket line

Teen web pages kholo, phir Back dabao. Tum us page pe lautte ho jo sabse aakhri dekha tha. Ticket counter pe ulta hai: jo pehle aaya use pehle serve karte hain. In do rules se do data structures bante hain.

> **Definition:** **Stack** woh list hai jisme sirf ek end pe jodte aur hatate ho, jise **top** kehte hain. Aakhri mein judi value sabse pehle nikalti hai, ise **LIFO** (last in, first out) kehte hain. Plates ka dher aise chalta hai.

> **Definition:** **Queue** woh list hai jisme peeche jodte ho aur aage se hatate ho. Pehle judi value pehle nikalti hai, ise **FIFO** (first in, first out) kehte hain. Ticket ki line aise chalti hai.

## Part 1: Stack (aakhri aaya, pehle gaya)

## Stack ek ADT

> **Definition:** Stack ke operations hain **push** (upar jodo), **pop** (top hatao), **peek** (top padho) aur **isEmpty**. Har ek O(1) time leta hai. Values kaise store hon, woh alag faisla hai.

> **Definition:** **Overflow** matlab bhare stack pe push karna. **Underflow** matlab khali stack se pop karna. Sahi program dono check karta hai.

## Array mein stack

<!-- flow: stack-parts -->

<!-- anim: ds-stack -->

<!-- code: ch07/01_stack_array.cpp predict -->

Pop pe sirf `top` number badalta hai. Purani value apne dabbe mein rehti hai jab tak agla push use na likh de.

> **Yahan sab phaste hain: khali stack pop karna.** `top` -1 ho toh `s[top]` array ke bahar hai. Har pop se pehle `top >= 0` check karo.

**Cost:** push, pop aur peek O(1) hain. Array sabse badi size fix kar deta hai.

## Use: brackets milana

<!-- code: ch07/02_brackets.cpp predict -->

> **Yahan sab phaste hain: sirf ginna kaafi nahi.** `([)]` mein har bracket ek ek hai, par jodiyan cross karti hain. Sirf stack yaad rakhta hai agla kaunsa bracket band hona chahiye.

## Linked list se stack

<!-- flow: stack-linked -->

Linked list ka head natural top hai: wahan jodna aur hatana O(1) hai, aur koi fixed size nahi.

<!-- code: ch07/03_stack_list.cpp predict -->

| | Array stack | Linked-list stack |
|---|---|---|
| size | fixed | memory ho tab tak badhta hai |
| extra memory | khali dabbe | har value pe ek pointer |
| push aur pop | O(1) | O(1) |

## Ek array mein do stacks

> **Definition:** **Multiple stacks** matlab do ya zyaada stacks jo ek hi array baantte hain. Do ho toh ek left end se badhta hai aur doosra right end se. Ek stack jo jagah use nahi karta, woh doosre ke liye khali rehti hai.

<!-- flow: two-stacks -->

<!-- anim: ds-twostack -->

<!-- code: ch07/04_two_stacks.cpp predict -->

> **Yahan sab phaste hain: full wala test.** Array tab full hai jab `left + 1 == right`, tab nahi jab ek stack beech tak pahunche.

## Infix, prefix aur postfix

> **Definition:** **Infix** form mein operator apne numbers ke beech hota hai: `2 + 3`. **Postfix** form mein unke baad: `2 3 +`. **Prefix** form mein unse pehle: `+ 2 3`.

Postfix ko brackets nahi chahiye, aur na yeh rule ki kaunsa operator pehle chale. Computer ise ek stack se ek pass mein nikaal leta hai.

### Postfix ki value nikalna

<!-- code: ch07/05_postfix_value.cpp predict -->

Scroll karo aur stack ko `2 3 * 4 +` pe kaam karte dekho.

<!-- flow: postfix-eval -->

<!-- anim: ds-postfix -->

> **Yahan sab phaste hain: do numbers ka order.** Pehla pop **doosra** number deta hai. `9 2 -` ke liye 9 - 2 nikalna hai, 2 - 9 nahi.

### Infix ko postfix banana

> **Definition:** Operator ki **precedence** batati hai woh kitni strongly chipakta hai. `*` aur `/`, `+` aur `-` se pehle aate hain. Converter isse tay karta hai ki intezaar karta kaunsa operator pehle baahar jaaye.

<!-- anim: ds-infix -->

<!-- code: ch07/06_infix_to_postfix.cpp predict -->

### Dry run

`(2+3)*4-5`:

| padha | operator stack | ab tak postfix |
|---|---|---|
| ( | ( | |
| 2 | ( | 2 |
| + | ( + | 2 |
| 3 | ( + | 23 |
| ) | khali | 23+ |
| * | * | 23+ |
| 4 | * | 23+4 |
| - | - | 23+4* |
| 5 | - | 23+4*5 |
| end | khali | 23+4*5- |

### Infix se postfix ke rules

| Rule | Jab padho | Yeh karo |
|---|---|---|
| 1 | operand (akshar ya number) | turant output mein jodo |
| 2 | `(` | stack pe push karo |
| 3 | `)` | `(` tak output mein pop karo, phir dono brackets hata do |
| 4 | operator, aur stack khali ho ya top pe `(` ho | push karo |
| 5a | top se taqatwar operator | push karo |
| 5b | top se kamzor operator | top ko output mein pop karo, phir dobara compare karo |
| 5c | top ke barabar operator, left to right | top pop karo, phir dobara compare karo |
| 5d | top ke barabar operator, right to left (`^`) | push karo |
| 6 | expression khatam | sab output mein pop karo |

| Operator | Taqat | Associativity |
|---|---|---|
| `^` | sabse zyada | right to left |
| `*` `/` | beech wali | left to right |
| `+` `-` | sabse kam | left to right |

> **Definition:** **Associativity** batati hai ki do barabar operators mein pehle kaun chalega. `A - B - C` matlab (A - B) - C, yaani left to right. `A ^ B ^ C` matlab A ^ (B ^ C), yaani right to left.

### Saare rules ek program mein

> **Definition:** **Operand** ek value hai, jaise `K` ya `5`. **Operator** values pe kaam karne wala sign hai, jaise `+` ya `^`.

<!-- code: ch07/14_infix_rules.cpp predict -->

**Cost:** O(n): har symbol zyada se zyada ek baar push aur pop hota hai.

Haath se try karo: `A^B^C` se `ABC^^` banta hai, aur `a*(b+c)/d` se `abc+*d/`.

### Overflow aur underflow

> **Definition:** **Overflow** matlab pehle se full structure mein jodna. **Underflow** matlab khali structure se hatana. Achha program array chhoone se pehle dono check karta hai.

| Structure | Overflow kab | Underflow kab |
|---|---|---|
| array wala stack | top = SIZE - 1 | top = -1 |
| array wali simple queue | rear = SIZE - 1 | front > rear |
| linked stack ya queue | memory khatam | koi node na ho |

### Stack: overflow aur underflow

> **Definition:** **Stack overflow** full stack pe push hai. **Stack underflow** khali stack pe pop hai.

<!-- code: ch07/12_stack_overflow.cpp predict -->

**Cost:** har check O(1) hai.

### Queue: overflow aur underflow

> **Definition:** **Queue overflow** tab hota hai jab rear aakhri dabbe pe ho aur enqueue ho. **Queue underflow** khali queue pe dequeue hai.

<!-- code: ch07/13_queue_overflow.cpp predict -->

**Cost:** har check O(1) hai. Simple queue front se pehle ke dabbe waste karti hai; circular queue unhe dobara use karti hai.

## Stack aur recursion

Har function call **call stack** pe push hoti hai aur return pe pop, jaisa Chapter 4 mein dekha. Kisi bhi recursion ko loop aur apne stack se likh sakte ho. Jo recursion base case tak kabhi nahi pahunchta, woh stack overflow karta hai.

## Part 2: Queue (pehle aao, pehle jao)

## Queue ek ADT

> **Definition:** Queue ke operations hain **enqueue** (peeche jodo), **dequeue** (aage se hatao), **front** (aage wali value padho) aur **isEmpty**. Har ek O(1) mein ho sakta hai.

## Array mein queue

<!-- anim: story-queue -->

<!-- flow: queue-parts -->

<!-- anim: ds-queue -->

<!-- code: ch07/07_queue_array.cpp predict -->

Aage ke dabbe dobara use nahi hote, toh lambi chalne wali queue mein kam values hone pe bhi jagah khatam ho jaati hai.

### Linked list se queue

> **Definition:** **Linked queue** values ko nodes mein rakhti hai, ek `front` pointer aur ek `rear` pointer ke saath. Ek ek node badhti hai, toh kabhi full nahi hoti. **Enqueue** rear pe jodta hai, **dequeue** front se hatata hai, aur **peek** front padhta hai.

<!-- code: ch07/11_queue_list.cpp predict -->

**Cost:** enqueue, dequeue aur peek O(1) hain. display O(n) hai.

## Circular queue

> **Definition:** **Circular queue** array ko gola maanti hai: aakhri dabbe ke baad dabba 0. Remainder operator `%` yeh ghumata hai. Aage khali hue dabbe dobara use hote hain.

<!-- flow: circular-queue -->

<!-- anim: ds-cqueue -->

<!-- code: ch07/08_circular_queue.cpp predict -->

> **Yahan sab phaste hain: khali ya full?** Sirf `front` aur `rear` se dono ek jaise dikhte hain. `count` rakhne se fark pata chalta hai.

Queue linked list se bhi banti hai: `tail` pointer pe jodo aur `head` se hatao. Dono O(1) hain.

## Deque

> **Definition:** **Deque** (double-ended queue, bolte hain "deck") dono ends pe jodne aur hatane deti hai. Yeh stack ya queue dono ban sakti hai. C++ mein `<deque>` mein hai.

<!-- flow: deque -->

<!-- anim: ds-deque -->

<!-- code: ch07/09_deque.cpp predict -->

> **Definition:** **Input-restricted deque** mein insertion sirf ek end se hota hai, par deletion dono ends se.

> **Definition:** **Output-restricted deque** mein deletion sirf ek end se hota hai, par insertion dono ends se.

## Priority queue

> **Definition:** **Priority queue** mein har value ki priority hoti hai, aur sabse zyaada priority wala pehle nikalta hai, aane ka order kuch bhi ho. Hospital sabse urgent patient pehle dekhta hai.

<!-- flow: pqueue -->

<!-- anim: ds-pqueue -->

<!-- code: ch07/10_priority_queue.cpp predict -->

> **STL way:** `<stack>` mein `push`, `pop` aur `top` hain. `<queue>` mein `queue` aur `priority_queue` hain, jo heap rakhta hai aur sabse bada O(log n) mein nikalta hai. Woh heap Chapter 10 mein banayenge.

## Queue aur stack kahan aate hain

| Stack | Queue |
|---|---|
| editor ka Undo | printer ke jobs |
| Back button | server ka intezaar karti requests |
| function calls | breadth-first search (Chapter 11) |

<!-- extra -->
## Quick quiz

1. Stack kaunsa order follow karta hai?
2. Stack overflow kya hai?
3. Underflow kya hai?
4. top = -1 ka matlab?
5. Kaunse stack ki size limit fixed nahi?
6. Linked stack mein push kahan hota hai?
7. Do stacks ek array kaise share karte hain?
8. A + B * C ko postfix mein badlo.
9. (A + B) * (C - D) ko postfix mein badlo.

**Answers:** (1) last in, first out, (2) full stack pe push, (3) khali structure se hatana, (4) stack khali hai, (5) linked-list wala, (6) head pe, (7) dono ends se, ek doosre ki taraf, (8) `ABC*+`, (9) `AB+CD-*`.

<!-- /extra -->
<!-- extra -->
## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ke "Agla lamba insaan" pe: har value ke liye uske right mein pehli badi value dhoondo.

1. Samjho: n values andar, n answers bahar, aage kuch bada na ho toh -1.
2. Examples: `4 5 2 25` se `5 25 25 -1`.
3. Brute force: har value ke liye right mein dhoondo. O(n²), 10^5 ke liye slow.
4. Optimize: right se chalo aur possible answers ka stack rakho. Har value ek baar push aur pop hoti hai: O(n).
5. Test: girti values, badhti values, barabar values.

<!-- /extra -->
## Yeh kahan dikhta hai

Browser ka Back button, Ctrl+Z, printer queue aur bheje jaane ka intezaar karte messages, sab stack ya queue hain. Compilers brackets check karne aur expressions nikalne ke liye stack use karte hain.

<!-- extra -->
## Pattern cards

> **Pattern:** "sabse haal ka", "undo", "matching jodiyan" → stack.

> **Pattern:** "aane ke order mein", "baari baari" → queue.

> **Pattern:** har value ke liye "agla bada" ya "agla chhota" → stack, O(n).

> **Pattern:** baar baar "sabse urgent pehle", "sabse bada pehle" → priority queue.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- khali structure pe pop ya dequeue
- bhare array pe push ya enqueue
- sirf ek value
- circular queue jo ek se zyaada baar ghoome
- brackets jo closing se shuru hon, ya kabhi band na hon
- `-` aur `/` ke liye numbers ka order

<!-- /extra -->
<!-- extra -->
## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch07 -->

<!-- /extra -->