# Chapter 8: Search techniques

## Searching: value dhoondhna

> **Definition:** **Searching** matlab yeh dhoondhna ki value kahan rakhi hai, ya pata karna ki woh hai hi nahi. Jo value tum dhoondh rahe ho use **target** kehte hain. Search position batati hai, ya -1 jab target nahi milta.

Shelf se ek book, phone mein ek contact, list mein ek naam: har search ek hi kaam hai. Ek jagah chuno, compare karo, aur decide karo ki agla kahan dekhna hai.

<!-- anim: story-search -->

Har search ke steps:

1. Dekhne ki pehli jagah chuno.
2. Wahan ki value ko target se compare karo.
3. Barabar ho toh ruko aur position batao.
4. Nahi toh agli jagah chuno.
5. Koi jagah na bache toh ruko aur -1 batao.

```text
ALGORITHM Search(a, n, target)
  place ← first place to look
  WHILE a place is left to look
    IF a[place] = target
      RETURN place
    END IF
    place ← next place to look
  END WHILE
  RETURN -1
```

Searches sirf is mein alag hoti hain ki agli jagah kaise chunti hain. Linear search agla dabba leta hai. Binary search bachi hui list ka beech leta hai. Hash table value se hi dabba nikaalta hai.

<!-- flow: search -->

| Search | Sorted data chahiye? | Worst case mein checks | Kahan |
|---|---|---|---|
| Linear | nahi | n | neeche |
| Sequential (sorted) | haan | n, par jaldi ruk sakta hai | neeche |
| Binary | haan | lagbhag log₂ n | neeche |
| Indexed | haan | index mein ek nazar, phir ek block | is chapter mein aage |
| Hash table | nahi | lagbhag 1 | is chapter mein aage |

## Linear search: har dabba check karo

> **Definition:** **Linear search** shuru se ek ek element check karta hai jab tak value mil na jaaye ya elements khatam na ho jaayein. Yeh kisi bhi array pe chalta hai, sorted ho ya nahi, aur n checks tak leta hai.

Tumhari roll number ki parchi kho gayi aur class ki list sorted nahi hai. Apna naam dhoondhne ka ek hi tareeka hai: upar se shuru karo aur har naam check karo jab tak tumhara na mil jaaye.

<!-- flow: linear-scan -->

<!-- anim: ds-linear -->

<!-- code: ch02/03_linear_search.cpp predict -->

Value pehle dabbe mein hai, toh ek step mein kaam ho gaya. Hai hi nahi, toh saare n dabbe check karne padte hain. Big-O worst case batata hai, isliye linear search O(n) hai.

## Sequential search: sorted list pe jaldi ruko

> **Definition:** **Sequential search** **sorted** list pe elements ko order mein check karta hai, linear search ki tarah, lekin jaise hi target se bada value mile, ruk jaata hai. Uske baad sab kuch bada hai, toh target wahan nahi ho sakta. (Kuch books "sequential search" ko linear search ka doosra naam kehti hain. Yahan iska matlab yeh sorted version hai.)

Alphabetical class list mein "Meena" dhoondhte ho toh "Neha" pe ruk jaate ho: list woh jagah paar kar chuki hai jahan Meena hoti.

<!-- flow: sequential-stop -->

<!-- anim: ds-sequential -->

<!-- code: ch08/07_sequential_search.cpp predict -->

Jo value list mein hai uska cost linear search jaisa hi hai. Jo value nahi hai, usme checks bach sakte hain. Worst case mein (target sabse bada) phir bhi saare n dabbe check hote hain, toh yeh abhi bhi O(n) hai. Binary search, agla, sorted data pe kaafi behtar hai.

## Binary search: dictionary beech se kholo

Paper dictionary mein "mango" dhoondhne ke liye tum page 1 se shuru nahi karte. Beech ke paas kholte ho, "lemon" dikhta hai, aur pata chal jaata hai ki mango baad mein aayega. Toh pehla aadha phenk do aur doosre aadhe pe yahi dohrao. Har baar dekhne pe bache hue pages aadhe ho jaate hain.

<!-- anim: halving -->

> **Definition:** Array **sorted** (ascending order mein) tab hai jab har element agle element se chhota ya barabar ho: `5 12 18 23`. Descending order ulta hai, sabse bada pehle. Kuch algorithms, jaise binary search, sirf sorted data pe chalte hain.

> **Definition:** **Binary search** sorted array mein value dhoondhta hai: beech wala element dekho aur woh aadha phenk do jisme value ho hi nahi sakti, baar baar. Har check bacha hua hissa aadha kar deta hai, toh 10 lakh sorted values ke liye sirf lagbhag 20 checks.

Yeh sirf sorted array pe kaam karta hai.

<!-- flow: binary-steps -->

<!-- anim: ds-binary -->

<!-- code: ch02/04_binary_search.cpp predict -->

`low` aur `high` array ka woh hissa batate hain jisme answer abhi bhi ho sakta hai. Har step beech wale dabbe ko dekhta hai aur woh aadha phenk deta hai jisme target ho hi nahi sakta. Jab `low` `high` se aage nikal jaaye, kuch nahi bacha, yaani value hai hi nahi.

`mid = (low + high) / 2` beech wala dabba hai. (Poore numbers divide karne pe .5 hat jaata hai, isliye 9 / 2 = 4.) Aage bahut bade arrays mein tum `low + (high - low) / 2` dekhoge: answer wahi, par overflow nahi hota.

### Dry run

`5 12 18 23 37 41 59 64 78 90` mein 41 dhoondo:

| step | low | high | mid | a[mid] | faisla |
|---|---|---|---|---|---|
| 1 | 0 | 9 | 4 | 37 | 37 < 41, right jao: low = 5 |
| 2 | 5 | 9 | 7 | 64 | 64 > 41, left jao: high = 6 |
| 3 | 5 | 6 | 5 | 41 | index 5 pe mil gaya |

Chhe ki jagah teen baar dekhna pada. Ab tumhari baari: isi array mein 18 dhoondo aur Appendix B check karne se pehle paper pe table bharo. (Website har cell type karte hi check karti hai.)

| step | low | high | mid | a[mid] | faisla |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

<!-- widget: dry-run -->

> **Yahan sab phaste hain: binary search mein off-by-one.** Teen cheezein match honi chahiye: `high` `n - 1` se shuru ho, loop `while (low <= high)` ho, aur tum `mid + 1` ya `mid - 1` pe jao, kabhi `mid` pe nahi. Inme se ek bhi badla toh loop ya toh answer skip karega ya kabhi rukega nahi.

## Hashing: naam se contact dhoondhna

Phone mein sau se zyaada contacts hain, phir bhi naam type karte hi dikh jaata hai. Phone poori list nahi padhta. Woh naam se hi nikaal leta hai kahan dekhna hai. Yahi hashing hai.

> **Definition:** **Hashing** key ko position mein badalta hai, taaki value bina sab kuch dhoondhe mil jaaye. Average mein ek step mein milti hai. Contact lists, caches aur password checks ise use karte hain.

> **Definition:** **Key** woh hai jisse dhoondhte ho, jaise naam. **Value** woh jo uske saath hai, jaise phone number. Dono milke **key-value pair** banate hain.

## Hash table

> **Definition:** **Hash table** dabbon ka array hai, jinhe aksar **buckets** kehte hain. Har key apne liye chune dabbe mein rehti hai. Search mein seedha usi dabbe pe jaate ho.

> **Definition:** **Hash function** woh rule hai jo key ko dabba number banata hai. Same key ko hamesha same number milna chahiye. Achha function keys ko dabbon mein barabar phailata hai.

<!-- flow: hash-table -->

<!-- anim: ds-hash -->

<!-- code: ch08/01_hash_function.cpp predict -->

### Aam hash functions

| Method | Rule | Key 1234, table size 10 ka example |
|---|---|---|
| division | key % size | 4 |
| mid-square | key × key ke beech ke digits | 1522756, beech ka digit 2 |
| folding | key ke hisse jodo, phir % size | (12 + 34) % 10 = 6 |

Division method mein prime table size aksar keys ko behtar phailata hai.

## Collisions

> **Definition:** **Collision** tab hota hai jab do alag keys ko ek hi dabba mile. Possible keys dabbon se zyaada hon toh yeh ruk nahi sakta. Har hash table ko iske liye rule chahiye.

## Chaining

> **Definition:** **Chaining** mein har dabba un saari keys ki linked list rakhta hai jo wahan hash hui. Nayi key apne dabbe ki list mein judti hai. Search sirf usi list pe chalta hai.

<!-- code: ch08/02_chaining.cpp predict -->

> **Yahan sab phaste hain: galat dabbe mein dhoondhna.** Search wahi hash function use kare jo insert ne kiya. Table size badla toh har key dobara rakhni padegi.

## Open addressing

> **Definition:** **Open addressing** mein saari keys table ke andar hi rehti hain. Dabba bhara ho toh program doosre dabbe tay order mein try karta hai, ise **probing** kehte hain.

> **Definition:** **Linear probing** agla dabba try karta hai, phir agla, aur end ke baad shuru pe aata hai. Simple hai, par bhare dabbe ek jagah jama hote hain, ise **clustering** kehte hain.

Scroll karo aur keys ko apni jagah dhoondhte dekho.

<!-- anim: probing -->

<!-- code: ch08/03_linear_probing.cpp predict -->

> **Yahan sab phaste hain: bhari table.** Koi dabba khali na ho toh probing loop kabhi nahi rukta. Kuch dabbe khali rakho.

Probe karne ke do aur tareeke: **quadratic probing** 1, 4, 9 dabbe koodta hai, aur **double hashing** jump size ke liye doosra hash function use karta hai.

## Load factor

> **Definition:** **Load factor** keys ki ginti divided by dabbon ki ginti hai. Zyaada load factor matlab zyaada collisions. Limit paar hone pe libraries table badi karti hain. Ise **rehashing** kehte hain.

**Cost:** insert, search aur delete average mein O(1) hain. Har key ek hi dabbe mein gayi toh O(n) ho jaate hain.

<!-- extra -->
## unordered_map

> **STL way:** `unordered_map` key-value pairs hash table mein rakhta hai, aur `unordered_set` sirf keys. `m[key]` value padhta ya banata hai, aur `m.count(key)` poochta hai key hai ya nahi.

<!-- code: ch08/04_count_votes.cpp predict -->

> **Yahan sab phaste hain: padhne se ban jaata hai.** Key na ho toh `m[key]` use value 0 ke saath jod deta hai. Sirf check karna ho toh `m.count(key)` use karo.

<!-- /extra -->
<!-- extra -->
## Memory dekar speed lena

<!-- code: ch08/05_pair_sum.cpp predict -->

Do nested loops ko O(n²) chahiye. Dekhi values yaad rakhne mein O(n) memory lagti hai aur kaam O(n) mein hota hai.

<!-- /extra -->
## Indexing

> **Definition:** **Index** ek chhoti extra table hai jo batati hai records kahan hain, jaise book ke peeche ka index. **Dense index** mein har record ki entry hoti hai. **Sparse index** mein sorted records ke har block ki ek entry.

<!-- flow: index-blocks -->

<!-- anim: ds-indexed -->

<!-- code: ch08/06_sparse_index.cpp predict -->

| | Hashing | Index wala sorted data |
|---|---|---|
| ek exact key dhoondhna | average O(1) | binary search se O(log n) |
| 20 se 40 tak saari keys | sab check karo | 20 se shuru karke chalte jao |
| order rakhta hai | nahi | haan |

Databases dono dete hain. Bade databases aksar index ko B+ tree mein rakhte hain, jo Chapter 9 mein hai.

<!-- extra -->
## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ke "Tukde jinka jod k" pe: sum k wale lagataar tukde gino.

1. Samjho: tukde padosi values hain, aur values negative ho sakti hain.
2. Examples: `1 1 1`, k = 2 se 2.
3. Brute force: har start aur har end. O(n²).
4. Optimize: tukda = ek running total minus ek pehle wala. Pehle ke totals map mein gino: O(n).
5. Test: negative values, k = 0, pehle dabbe se shuru hone wala tukda.

<!-- /extra -->
## Yeh kahan dikhta hai

Contacts list, browser ka cache, spell checkers aur database lookups sab hashing use karte hain. Websites tumhare password ka hash bhi rakhti hain, ek kaafi mazboot hash function se, taaki password khud kabhi na rakhein.

<!-- extra -->
## Pattern cards

> **Pattern:** "pehle dekha hai kya?" → hash set, har check O(1).

> **Pattern:** "har ek kitni baar aaya?" → ginti wala hash map.

> **Pattern:** "x ka saathi dhoondho" → chalte hue values map mein rakho.

> **Pattern:** keys order mein chahiye → sorting ya tree use karo, hash table nahi.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- jo key hai hi nahi
- bahut saari barabar keys
- saari keys ek dabbe mein
- `%` ke saath negative keys, jo negative result de sakti hain
- linear probing mein bhari table
- sum jo `int` mein fit na ho

<!-- /extra -->
<!-- extra -->
## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch08 -->

<!-- /extra -->