# Chapter 12: Greedy algorithms

## Chhutta lautana

Dukandaar ko tumhe ₹786 dene hain. Woh notes ka har mix try nahi karta. Sabse bada note jo fit ho woh deta hai, phir agla, jab tak kuch na bache. Yahi aadat greedy algorithm hai.

> **Definition:** **Greedy algorithm** answer step by step banata hai, hamesha abhi sabse achhi dikhne wali choice leta hai, aur use kabhi nahi badalta. Yeh chhota aur tez hota hai. Sahi sirf kuch problems ke liye hai.

> **Definition:** **Optimization problem** kai allowed answers mein se sabse achha maangti hai, jaise sabse kam coins ya sabse zyaada meetings. Rules maanne wala answer **feasible** hai. Sabse achha feasible answer **optimal** hai.

## Greedy kab chalta hai

> **Definition:** Problem mein **greedy choice property** tab hai jab kisi best answer mein pehle sabse achhi dikhne wali choice hamesha ho. Tab woh choice lena safe hai.

> **Definition:** Problem mein **optimal substructure** tab hai jab best answer chhoti problems ke best answers se bana ho. Greedy choice ke baad jo bachta hai woh usi kism ki problem hai.

<!-- widget: coin-picker -->

<!-- code: ch12/01_coin_change.cpp predict -->

**Cost:** coins pe ek pass, O(coins ki ginti).

## Greedy kab fail hota hai

<!-- code: ch12/02_greedy_fails.cpp predict -->

> **Yahan sab phaste hain: pehle idea pe bharosa.** Greedy galat hone pe bhi sahi lagta hai. Kuch chhote cases haath se try karo, aur aisa dhoondho jahan doosri choice behtar ho.

> **Definition:** **Counterexample** woh ek input hai jispe tareeka galat answer deta hai. Tareeka galat saabit karne ke liye ek hi counterexample kaafi hai.

## Meetings chunna

Ek room, bahut requests. Kaunsi maanoge?

| Greedy rule | Hamesha best? |
|---|---|
| sabse chhoti meeting pehle | nahi |
| sabse pehle shuru hone wali | nahi |
| sabse pehle khatam hone wali | haan |

Scroll karo aur room bharte dekho.

<!-- anim: meetings -->

<!-- code: ch12/03_meetings.cpp predict -->

Kyun chalta hai: pehle khatam hone wali meeting room sabse zyaada der khali chhodti hai. Koi bhi best plan apni pehli meeting isse badal sakta hai, bina nuksaan.

**Cost:** sorting O(n log n), phir ek pass.

## Fractional knapsack

> **Definition:** **Knapsack problem** mein limited jagah wale bag mein sabse zyaada value bharni hai. **Fractional** version mein item ka hissa le sakte ho. **0/1** version mein item poora lete ho ya bilkul nahi.

<!-- code: ch12/04_fractional_knapsack.cpp predict -->

> **Yahan sab phaste hain: 0/1 alag hai.** Value per kilo wala greedy tabhi sahi hai jab hisse allowed hon. 0/1 version ke liye dynamic programming use karo, agle chapter mein.

## Trains aur platforms

<!-- code: ch12/05_platforms.cpp predict -->

## Greedy tareeke jo tum jaante ho

| Algorithm | Greedy choice |
|---|---|
| Dijkstra | sabse paas wala vertex poora karo |
| Prim | tree se bahar ka sabse sasta edge jodo |
| Kruskal | sabse sasta edge lo jo cycle na banaye |
| selection sort | bachi sabse chhoti value rakho |
| Huffman coding | do sabse kam aane wale letters jodo |

## Greedy ya dynamic programming?

| | Greedy | Dynamic programming |
|---|---|---|
| choices | ek, kabhi wapas nahi | saari, compare |
| speed | aam taur pe tez | aam taur pe dheema |
| sahi | sirf saboot ke saath | jab substructure fit ho |

## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ke "Rescue boats" pe: do-seat wali sabse kam boats mein sabko le jao.

1. Samjho: boat mein zyaada se zyaada do log, aur weight limit.
2. Examples: weights `3 2 2 1`, limit 3 ke liye 3 boats.
3. Brute force: har jodi try karo. Bahut slow.
4. Optimize: sabse bhaari ko jaana hi hai. Dono fit hon toh use sabse halka saathi do. Sort, phir do pointers: O(n log n).
5. Test: ek insaan, koi jodi nahi banti, sab halke.

## Yeh kahan dikhta hai

Cash counters, meeting room booking, file compression aur network routing, sab greedy choices use karte hain.

## Pattern cards

> **Pattern:** "sabse zyaada events jo overlap na karein" → finish time se sort.

> **Pattern:** size limit ke saath "sabse kam groups" → sort, phir dono ends se jodi.

> **Pattern:** "sabse sasta jodna" → min-heap.

> **Pattern:** chhote case pe greedy fail → dynamic programming socho.

## Edge-case checklist

- ek item, ya koi fit nahi
- ties: do choices barabar achhi
- chhuti meetings (ek khatam, doosri shuru)
- input abhi sorted nahi
- totals jinhe `long long` chahiye
- tumhare rule ka counterexample

## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch12 -->
