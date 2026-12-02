# Chapter 13: Dynamic programming

## Do baar solve nahi karna

Koi poochta hai 1+1+1+1+1 aur tum kehte ho 5. Woh ek aur +1 jodta hai aur tum turant 6 kehte ho. Tumne dobara nahi gina, kyunki yaad tha. Yahi dynamic programming hai.

> **Definition:** **Dynamic programming** (DP) chhoti problems ek baar solve karke unke answers bachata hai. Aage ke steps wahi answers dobara use karte hain. Isse kai dheeme recursions tez programs ban jaate hain.

> **Definition:** Problem mein **overlapping subproblems** tab hain jab wahi chhoti problem kai baar chahiye. **Optimal substructure** tab hai jab best answer chhote best answers se bane. DP ko dono chahiye.

## Memoization: upar se neeche

> **Definition:** **Memoization** matlab recursion waisa hi rakho aur har answer pehli baar nikalte hi store karo. Agli baar stored value padhi jaati hai. Ise top-down DP bhi kehte hain.

<!-- code: ch13/01_fib_memo.cpp predict -->

Saade recursion ko fib(7) ke liye 41 calls chahiye. Memo ke saath 13.

## Tabulation: neeche se upar

> **Definition:** **Tabulation** loop se table ko sabse chhote case se upar bharta hai. Recursion ki zaroorat nahi. Ise bottom-up DP bhi kehte hain.

<!-- anim: stairs-table -->

<!-- code: ch13/02_stairs_table.cpp predict -->

> **Definition:** **State** batata hai table ka dabba kaunsi chhoti problem hai. **Transition** woh rule hai jo pehle ke dabbon se dabba bharta hai. **Base case** woh dabba jo seedha bharte ho.

## Sabse kam coins

<!-- widget: dp-table -->

<!-- code: ch13/03_min_coins.cpp predict -->

Chapter 12 mein greedy ne iske liye 3 coins diye the. DP har aakhri coin try karke 2 dhoondhta hai.

## 0/1 knapsack

<!-- code: ch13/04_knapsack.cpp predict -->

> **Yahan sab phaste hain: loop ki direction.** Badi jagah se chhoti chalo. Upar ki taraf chaloge toh wahi item baar baar le liya jaayega.

## Do words: longest common subsequence

> **Definition:** **Subsequence** letters ka order rakhta hai par kuch chhod sakta hai. **Longest common subsequence** sabse lamba woh hai jo dono words mein ho. File compare karne wale tools yahi idea use karte hain.

<!-- code: ch13/05_common_subsequence.cpp predict -->

## Grid paar karna

<!-- code: ch13/06_grid_paths.cpp predict -->

## Kisi bhi DP problem ke steps

| Step | Sawaal |
|---|---|
| 1. state | ek dabbe ka matlab kya hai? |
| 2. transition | pehle ke dabbe yeh kaise banate hain? |
| 3. base case | kaunse dabbe turant pata hain? |
| 4. order | kaunse dabbe pehle bharne hain? |
| 5. answer | result kaunse dabbe mein hai? |

## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ke "Do padosi nahi" pe.

1. Samjho: numbers chuno, do padosi kabhi nahi.
2. Examples: `2 7 9 3` se 11.
3. Brute force: har choice try karo. O(2^n).
4. Optimize: har number ke liye liya aur chhoda, dono ka best rakho. O(n).
5. Test: ek number, do numbers, sab barabar.

## Yeh kahan dikhta hai

Spell checkers, map routes, file comparison aur video game path planning dynamic programming use karte hain.

## Pattern cards

> **Pattern:** "kitne tareeke" → pehle states ke tareeke jodo.

> **Pattern:** dohrati choices ke saath "sabse kam" ya "sabse zyaada" → amount pe DP.

> **Pattern:** do strings → dono lengths se indexed table.

> **Pattern:** khud ko dohrata recursion → memo jodo.

## Edge-case checklist

- n = 0 ya n = 1
- koi sahi answer nahi
- saari values negative
- border pe table indexes
- overflow hone wale numbers
- knapsack mein loop ki direction

## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch13 -->
