# Chapter 5: Sorting

## Haath mein patte

Tum taash ke patte ek ek karke uthate ho. Har naya patta haath ke patton mein apni sahi jagah jaata hai, aur bade patte jagah banane ke liye khisak jaate hain. Aakhri patte ke baad haath order mein hota hai. Tumne abhi ek sorting algorithm chalaya.

> **Definition:** **Sorting** matlab values ko order mein jamaana. **Ascending** order chhote se bade ki taraf jaata hai; **descending** order bade se chhote ki taraf. Marks, prices aur naam aksar sorted chahiye hote hain.

## Sort karna hi kyun?

Sorted data se doosre kaam aasaan ho jaate hain:

- Binary search (Chapter 2) sirf sorted array pe chalta hai.
- Barabar values bagal mein aa jaati hain, toh alag values ginne mein ek hi pass lagta hai.
- Sabse paas wale do numbers hamesha padosi hote hain.

> **Definition:** Do values ko **swap** karna matlab unki jagah badalna. C++ mein ek value ko pakde rakhne ke liye teesra variable chahiye jab doosri hilti hai. C++ ka `swap(a, b)` yeh kaam khud kar deta hai.

## Bubble sort: padosiyon ko swap karo

Pehli do values dekho. Order galat hai toh swap karo. Ek step right jao aur phir wahi karo, end tak. Sabse badi value aakhri dabbe tak pahunch jaati hai, jaise bulbula upar aata hai.

> **Definition:** **Pass** array pe ek poora chakkar hai. **Bubble sort** pass pe pass karta hai, galat order wale padosiyon ko swap karte hue, jab tak kisi pass mein koi swap na ho. Har pass ke baad ek aur badi value end mein apni jagah pahunch jaati hai.

<!-- flow: sort-passes -->

<!-- anim: sort-bubble -->

<!-- code: ch05/01_bubble_sort.cpp predict -->

Pass 1 ke baad sabse badi value apni jagah, pass 2 ke baad do sabse badi, aise hi. Isi liye har pass ek dabba pehle ruk sakta hai.

> **Yahan sab phaste hain: andar wale loop ki limit.** Loop `a[i + 1]` dekhta hai, isliye `i` zyaada se zyaada `n - 2` tak jaaye: `i < n - 1 - pass`. `i < n` likhoge toh aakhri comparison array ke bahar padhta hai.

**Cost:** ek loop ke andar loop, toh worst aur average case mein O(n²). Pehle se sorted array pe pehle pass mein koi swap nahi hota aur function ruk jaata hai: O(n).

## Selection sort: sabse chhota chuno

> **Definition:** **Selection sort** unsorted hisse mein sabse chhoti value dhoondhta hai aur use agli position mein swap karta hai, ek baar mein ek position. Yeh hamesha poora unsorted hissa dekhta hai, toh O(n²) time lagta hai, par swaps bahut kam karta hai.

<!-- flow: select-passes -->

<!-- anim: sort-selection -->

<!-- code: ch05/02_selection_sort.cpp predict -->

Yeh hamesha poora unsorted hissa dhoondhta hai, array pehle se sorted ho tab bhi, isliye har case mein O(n²). Achhi baat: zyaada se zyaada n - 1 swaps karta hai.

## Insertion sort: haath jamao

> **Definition:** **Insertion sort** array ka left hissa sorted rakhta hai aur har nayi value ko us hisse mein uski jagah daalta hai. Kai log taash ke patte aise hi jamaate hain. Data lagbhag sorted ho toh yeh tez hai.

<!-- flow: insert-passes -->

<!-- anim: sort-insertion -->

<!-- code: ch05/03_insertion_sort.cpp predict -->

### Dry run

`hand = 7 3 9 2 5`:

| i | card | right khisakne wale patte | baad mein array |
|---|---|---|---|
| 1 | 3 | 7 | 3 7 9 2 5 |
| 2 | 9 | koi nahi | 3 7 9 2 5 |
| 3 | 2 | 9, 7, 3 | 2 3 7 9 5 |
| 4 | 5 | 9, 7 | 2 3 5 7 9 |

**Cost:** worst case (bada pehle) mein O(n²), par array pehle se sorted ho toh sirf O(n), kyunki koi patta hilta hi nahi. Isi liye chhote ya lagbhag sorted data ke liye yeh achha hai.

## Inki race

Neeche teeno sorts ko wahi numbers milte hain. Har tick mein har sort ek comparison karta hai. Dekho pehle kaun khatam hota hai, phir sorted list aur ulti list try karo.

<!-- widget: sort-race -->

## Merge sort: todo aur jodo

> **Definition:** **Divide and conquer** matlab problem ko apni hi chhoti copies mein todna, har ek ko solve karna, aur answers jodna. **Merge sort** array ko aadha karta hai, har half ko merge sort se sort karta hai, aur dono sorted halves ko merge karta hai. Merge sort O(n log n) time leta hai par merge ke liye extra space chahiye.

> **Definition:** Do sorted lists ko **merge** karna matlab unhe ek sorted list banana, baar baar dono ki aage wali value mein se chhoti lekar. Har list ka sirf aage wala hissa dekhna hota hai, toh n aur m values ki lists O(n + m) time leti hain.

<!-- flow: merge-split -->

<!-- anim: merge-tree -->

Yeh Chapter 4 wala recursion hai. Base case ek value wala tukda hai: woh pehle se sorted hai.

<!-- anim: sort-merge -->

<!-- code: ch05/04_merge_sort.cpp predict -->

> **Yahan sab phaste hain: bache hue patte.** Jab ek half khatam ho jaata hai, doosre mein values bachi hoti hain. Main loop ke baad wale do chhote `while` loops ke bina woh values kho jaati hain.

**Cost:** array ko lagbhag log₂ n baar aadha kar sakte hain, aur har level merge karne mein saari n values chhui jaati hain: har case mein O(n log n). Merge ke liye doosra array chahiye, isliye extra space O(n).

## Comparisons ginna

O(n²) aur O(n log n) mein kitna fark hai? Gino aur dekho:

<!-- code: ch05/05_count_comparisons.cpp predict -->

1,000 numbers pe bubble sort, merge sort se lagbhag 100 guna zyaada compare karta hai. 10 lakh numbers pe yeh fark lagbhag 50,000 guna ho jaata hai: ghante banaam ek second se bhi kam.

## Quick sort: ek ko jagah do, baaki baanto

> **Definition:** **Pivot** woh value hai jise array baantne ke liye chunte ho. **Quick sort** chhoti values uske left aur badi right le jaata hai, phir dono sides sort karta hai. Ek baar baantne ke baad pivot apni final jagah pe hota hai.

<!-- flow: quick-partition -->

<!-- anim: sort-quick -->

<!-- code: ch05/07_quick_sort.cpp predict -->

**Cost:** average mein O(n log n). Agar pivot hamesha sabse chhoti ya badi value ho, jaise is code mein pehle se sorted array pe, toh O(n²) ho jaata hai. Asli libraries pivot zyaada dhyaan se chunti hain.

## Shell sort: pehle lambi chhalang

> **Definition:** **Shell sort** ek **gap** door wali values pe insertion sort chalata hai, aur gap ko 1 tak chhota karta jaata hai. Bade gaps values ko jaldi door le jaate hain, aur gap 1 wala aakhri pass kaam poora karta hai.

<!-- flow: shell-gaps -->

<!-- anim: sort-shell -->

<!-- code: ch05/08_shell_sort.cpp predict -->

**Cost:** gaps pe depend karta hai. Yahan jaise aadha karne pe worst case O(n²) hai, aur aam taur pe plain insertion sort se kaafi tez.

## Heap sort: sabse bada end mein

> **Definition:** **Max-heap** woh tree hai jisme har parent apne bachchon se bada ya barabar hota hai. Array ise rakh sakta hai: dabbe i ke bachche dabbe 2i + 1 aur 2i + 2 hain. Isliye sabse badi value hamesha upar, dabbe 0 mein hoti hai.

<!-- anim: sort-heap -->

<!-- code: ch05/09_heap_sort.cpp predict -->

**Cost:** O(n log n), bina extra array ke. Chapter 10 mein heaps wapas aayenge.

## Radix sort: digit by digit

> **Definition:** **Radix sort** numbers ko ek ek digit se sort karta hai, aakhri digit se pehle tak, numbers compare kiye bina. Yeh numbers ko digit ke hisaab se 0 se 9 mein baantta hai, aur same digit wale apna pehle wala order rakhte hain.

<!-- flow: radix-passes -->

<!-- anim: sort-radix -->

<!-- code: ch05/10_radix_sort.cpp predict -->

**Cost:** O(d × (n + 10)), jahan d digits ki ginti hai. Yeh version 0 ya usse bade numbers ke liye hai.

## Stable aur in-place

> **Definition:** Sort **stable** hai agar barabar values apna purana order banaye rakhein. Sort **in-place** hai agar use sirf O(1) extra memory chahiye. Merge sort stable hai par in-place nahi, jabki heap sort in-place hai par stable nahi.

Stability tab matter karti hai jab har value ke saath aur data ho. Students ko marks se stable sort karo, toh 90 wale do students apne pehle wale order mein rehte hain.

| Sort | Best | Worst | Extra space | Stable |
|---|---|---|---|---|
| bubble | O(n) | O(n²) | O(1) | haan |
| selection | O(n²) | O(n²) | O(1) | nahi |
| insertion | O(n) | O(n²) | O(1) | haan |
| merge | O(n log n) | O(n log n) | O(n) | haan |
| quick | O(n log n) | O(n²) | O(log n) to O(n) | nahi |
| shell | O(n log n) | O(n²) | O(1) | nahi |
| heap | O(n log n) | O(n log n) | O(1) | nahi |
| radix | O(d(n + 10)) | O(d(n + 10)) | O(n + 10) | haan |

<!-- extra -->
## C++ ka bana banaya sort

Asli programs aur contests mein apna sort kam hi likhte ho. `<algorithm>` mein ek tez aur achhe se tested sort hai.

> **Definition:** **Comparator** woh rule hai jo batata hai do values mein se kaun pehle aaye. `greater<int>()` bada-pehle wala bana banaya comparator hai. Ise `sort` ko teesre argument ki tarah dete ho.

<!-- code: ch05/06_std_sort.cpp predict -->

`sort(a, a + n)` O(n log n) hai. Yeh stable nahi hai; chahiye toh `stable_sort` use karo.

> **Yahan sab phaste hain: end aakhri dabbe se ek aage hai.** `sort(a, a + n)` dabbe 0 se n - 1 sort karta hai. `a + n - 1` likhoge toh aakhri value wahi padi rahegi.

<!-- /extra -->
<!-- extra -->
## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ki "Sabse paas ke do prices" pe: kisi bhi do numbers ke beech sabse chhota fark dhoondo.

1. Samjho: saari jodiyon mein sabse chhota fark kaunsa hai?
2. Examples: `40 10 33 100 37` se 3 (40 aur 37). `7 1 7 3` se 0, kyunki do values barabar hain.
3. Brute force: do loops se har jodi try karo. O(n²): n = 100,000 ke liye bahut slow.
4. Optimize: sort ke baad sabse paas wali jodi padosi hi hogi. Sort karo, phir ek pass: O(n log n).
5. Test: do numbers, barabar numbers, negative numbers, aur sabse bada gap (`int` mein fit hota hai?).

<!-- /extra -->
## Yeh kahan dikhta hai

Shopping app ka "Price: low to high" ek sort hai. Contacts list, game ka leaderboard aur gallery ka naya-pehle order bhi. Python ka sort, aur objects ke liye Java ka sort, merge sort aur insertion sort pe bane hain, aur C++ ka `sort` chhote tukdon ke liye insertion sort pe aa jaata hai.

<!-- extra -->
## Pattern cards

> **Pattern:** "sabse paas", "duplicates", "kitne alag" → pehle sort, phir padosi compare karo, O(n log n).

> **Pattern:** do pehle se sorted lists → har ek mein ek index rakh ke merge karo, O(n + m).

> **Pattern:** n 10^5 tak → `sort` use karo. Bubble, selection aur insertion sort bahut slow hain.

> **Pattern:** chhota ya lagbhag sorted data → insertion sort tez hai.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- n = 1, aur n = 0 agar allowed ho
- pehle se sorted, aur ulta sorted
- saari values barabar, ya bahut repeats
- negative values
- fark ya sum jo `int` se bahar jaaye
- array ki boundary: `a[i + 1]` aur `a + n`

<!-- /extra -->
<!-- extra -->
## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch05 -->

<!-- /extra -->