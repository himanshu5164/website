# Chapter 10: Heaps

## Emergency room

Hospital aane ke order mein ilaaj nahi karta. Dil ka mareez mude hue takhne se pehle jaata hai, chahe takhna pehle aaya ho. Naye patients aate rehte hain, aur desk ko hamesha pata hona chahiye sabse urgent kaun hai. Heap yeh jaldi batata hai.

> **Definition:** **Heap** woh binary tree hai jo complete hai aur parent aur child ke beech ek order maanta hai. Sabse important value hamesha upar hoti hai. Priority queue aam taur pe isi se banti hai.

## Do rules

> **Definition:** Tree **complete** tab hai jab har level bhara ho, sirf aakhri level adhoora ho sakta hai jo left se bharta hai. Koi gap nahi bachta, isliye complete tree array mein theek baith jaata hai.

> **Definition:** **Max-heap** mein har parent apne bachchon se bada ya barabar hota hai, toh sabse badi value top pe. **Min-heap** mein har parent bachchon se chhota ya barabar, toh sabse chhoti top pe.

Heap sorted **nahi** hota. Sirf parent aur child compare hote hain, aur do bachche kisi bhi order mein ho sakte hain.

## Array ke andar tree

> **Definition:** Heap apna tree level by level **array** mein rakhta hai. Dabbe i wale node ke bachche dabbe 2i + 1 aur 2i + 2 mein hain, aur parent dabbe (i - 1) / 2 mein. Pointers ki zaroorat nahi.

<!-- flow: heap-array -->

<!-- anim: ds-heap -->

<!-- code: ch10/01_heap_array.cpp predict -->

| dabba | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| value | 50 | 30 | 40 | 10 | 20 | 35 |
| parent dabba | koi nahi | 0 | 0 | 1 | 1 | 2 |

## Insert: upar chadho

> **Definition:** **Sift up** (ya bubble up) value ko top ki taraf le jaata hai, order galat ho tab tak parent se swap karke. Yeh end mein value jodne ke baad use hota hai.

Scroll karo aur 50 ko chadhte dekho.

<!-- anim: sift-up -->

<!-- code: ch10/02_insert.cpp predict -->

> **Yahan sab phaste hain: top ka parent nahi hota.** Pehle `i > 0` check karo. `i` 0 ho toh `(i - 1) / 2` bhi 0 hai aur node khud se compare hoga.

## Top hatao: neeche doobo

> **Definition:** **Sift down** (ya sink) value ko leaves ki taraf le jaata hai, behtar bachche se swap karke. Yeh top hatane ke baad use hota hai, jab aakhri value uski jagah aati hai.

<!-- code: ch10/03_remove_top.cpp predict -->

> **Yahan sab phaste hain: galat bachcha chunna.** Max-heap mein **bade** bachche se swap karo. Chhote se swap karoge toh rule turant toot jaayega.

**Cost:** insert aur remove upar se neeche ek raasta chalte hain, toh O(log n). Top padhna O(1).

## Heap banana

> **Definition:** **Heapify** kisi bhi array ko heap banata hai, aakhri parent se shuru karke har parent ko neeche le jaake. Isme O(n) time lagta hai, jo ek ek value insert karne se tez hai.

<!-- code: ch10/04_build_heap.cpp predict -->

O(n) kyun? Aadhe nodes leaves hain aur kuch nahi karte. Baaki zyaadatar neeche ke paas hain aur sirf ek do step doobte hain.

<!-- extra -->
## priority_queue

> **STL way:** `priority_queue<int>` max-heap hai. Min-heap ke liye `priority_queue<int, vector<int>, greater<int>>` likho. Isme `push`, `top`, `pop`, `size` aur `empty` hain.

<!-- code: ch10/05_priority_queue.cpp predict -->

<!-- /extra -->
<!-- extra -->
## Best k rakhna

<!-- code: ch10/06_top_three.cpp predict -->

k size ka heap kam memory leta hai, toh values aati rahein tab bhi chalta hai.

<!-- /extra -->
## Heaps kahan use hote hain

| Kaam | Heap kyun |
|---|---|
| task scheduling | hamesha sabse urgent task chalao |
| heap sort (Chapter 5) | baar baar sabse bada nikalo |
| shortest paths (Chapter 11) | hamesha sabse paas wali jagah badhao |
| top k results | sirf k values rakho |
| running median | ek max-heap aur ek min-heap |

## Heap, BST ya sorted array?

| Operation | Heap | Balanced BST | Sorted array |
|---|---|---|---|
| sabse bada padhna | O(1) | O(log n) | O(1) |
| insert | O(log n) | O(log n) | O(n) |
| sabse bada hatana | O(log n) | O(log n) | O(1) |
| koi bhi value dhoondhna | O(n) | O(log n) | O(log n) |

<!-- extra -->
## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ke "Rassiyan jodo" pe: saari rassiyan sabse kam total cost mein jodo.

1. Samjho: har jod ka cost dono rassiyon ka sum hai.
2. Examples: `4 3 2 6` se 29.
3. Brute force: jodne ka har order try karo. Bahut slow.
4. Optimize: chhoti rassiyan zyaada baar gini jaayein, toh hamesha do sabse chhoti jodo. Min-heap woh deta hai: O(n log n).
5. Test: ek rassi, do rassiyan, bahut saari barabar, badi lambaiyan.

<!-- /extra -->
## Yeh kahan dikhta hai

Operating system agla process chunta hai, delivery app sabse urgent order, aur map app agli sabse paas wali sadak, sab heaps se.

<!-- extra -->
## Pattern cards

> **Pattern:** values aate hue baar baar "sabse bada" ya "sabse chhota" → heap.

> **Pattern:** "k-va sabse bada", "top k" → k size ka min-heap.

> **Pattern:** "do sabse saste jodo" → min-heap.

> **Pattern:** koi bhi value dhoondhni ho → heap galat tool hai.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- `top` ya `pop` se pehle khali heap
- ek value
- barabar values
- node jiska sirf left bachcha ho
- k 1 ke barabar aur k n ke barabar
- sum jinhe `long long` chahiye

<!-- /extra -->
<!-- extra -->
## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch10 -->

<!-- /extra -->