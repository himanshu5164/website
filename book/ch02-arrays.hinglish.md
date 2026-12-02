# Chapter 2: Arrays aur Big-O

## Train ki seats

Train ke coach mein 72 seats ek line mein hain, 1 se 72 tak number wali. Ticket pe seat 41 likha hai, toh tum seedha wahan jaate ho. Raste mein 1 se 40 tak ki seats check nahi karte. Array ka poora idea yahi hai: ek hi type ke dabbon ki line, memory mein ek ke baad ek, aur har dabbe ka ek number. Kyunki har dabba same size ka hai, computer ek step mein dabba 41 pe jump kar sakta hai.

> **Definition:** **Array** ek hi type ki fixed number ki values hain, memory mein ek ke bagal ek rakhi hui. Har value ek **element** hai, aur tum use uske **index** se pakadte ho, 0 se n - 1 tak, jahan n elements ki ginti hai. Class ke marks ya train coach ki seats array mein achhi tarah baithte hain.

C++ dabbon ko 0 se ginta hai, isliye 72 seats wale coach ke indexes 0 se 71 hain.

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| value | 42 | 7 | 19 | 88 | 3 | 56 |

`a[3]` 88 hai. `a[i]` padhna ya badalna utna hi time leta hai chahe array mein 6 dabbe hon ya 60 lakh.

<!-- anim: array-memory -->

<!-- anim: ds-array -->

## Data structure kya hota hai?

> **Definition:** **Data structure** values ko store karne ka tareeka hai taaki program unhe achhe se use kar sake. Yeh tay karta hai har value kahan rahegi aur us tak kaise pahunchoge. Sahi structure kaam tez karta hai: contacts list ko tez search chahiye, ticket line ko sahi order.

Array pehla hai jo tum seekhte ho. Is book ke baaki structures values ko alag shapes mein rakhte hain.

<!-- flow: ds-types -->

> **Definition:** **Linear** data structure mein values ek line mein hoti hain, har ek ke baad agli, jaise line mein khade students. Array, linked list, stack aur queue linear hain. **Non-linear** mein ek value kai doosri values tak le ja sakti hai, jaise tree aur graph mein.

> **Definition:** **Primitive** type ek value rakhta hai, jaise `int`, `char`, `double` ya `bool`. C++ yeh bane banaye deta hai. **Non-primitive** type bahut saari values saath rakhta hai, jaise 100 marks ka array.

> **Definition:** **Static** structure ka size fixed hota hai jo banate waqt chunte ho, jaise array. Yeh simple aur tez hai, par badh nahi sakta. **Dynamic** structure program chalte hue badhta aur ghatta hai, jaise linked list.

Picture ke baaki naam, short mein. Har ek ka apna chapter aata hai.

> **Definition:** **Linked list** dabbon ki chain hai jinhe node kehte hain. Har node ek value rakhta hai aur batata hai agla node kahan hai. Beech mein value jodne pe sirf links badalte hain, kuch khiskana nahi padta.

> **Definition:** **Stack** values ko ek hi end pe jodta aur hatata hai, jise top kehte hain. Aakhri mein daali value sabse pehle nikalti hai (last in, first out). Plates ka dher aur Undo button aise chalte hain.

> **Definition:** **Queue** values peeche jodta hai aur aage se hatata hai. Jo pehle aaya woh pehle jaata hai (first in, first out). Ticket counter aur printer ke jobs aise chalte hain.

> **Definition:** **Tree** upar ki ek value se shuru hota hai jise root kehte hain. Har value neeche doosri values mein phail sakti hai, aur koi loop nahi hota. Computer ke folders ke andar folders ek tree hain.

> **Definition:** **Graph** points ka set hai, jinhe vertices kehte hain, jo lines se jude hain, jinhe edges kehte hain. Koi bhi point kisi se bhi jud sakta hai, aur loops allowed hain. Sadkon se jude shehar, ya social app ke dost, graph hain.

> **Definition:** **Abstract data type** (ADT) batata hai data ke saath kya kar sakte ho, yeh nahi ki woh store kaise hai. Stack ek ADT hai: push, pop aur top dekh sakte ho. Storing array ya linked list kar sakti hai, aur stack use karne wale ko yeh jaanna zaroori nahi.

### Memory representation

> **Definition:** **Memory representation** matlab data structure computer ki memory mein kis tarah rakha jaata hai. Kuch apni values ek block mein saath saath rakhte hain, jaise array. Kuch unhe kahin bhi rakhte hain aur jodne ke liye addresses store karte hain, jaise linked list.

Array memory ke ek lagataar block mein baithta hai. Agar address 1000 se shuru ho aur har `int` 4 bytes le, toh `a[3]` 1000 + 3 × 4 = 1012 pe hai. Ek multiplication se koi bhi dabba mil jaata hai, isliye dabba 0 aur dabba 5000 ka access cost same hai. Linked structure apne tukde kahin bhi rakhta hai aur unhe jodne ke liye addresses store karta hai.

### Basic operations aur unka cost

| Operation | Matlab | Unsorted array |
|---|---|---|
| access | dabba i padhna | O(1) |
| traverse | har value dekhna | O(n) |
| search | value dhoondhna | O(n) |
| insert | beech mein value jodna | O(n) |
| delete | beech se value hatana | O(n) |
| update | dabba i badalna | O(1) |

O(...) ke nishaan iske baad wale section mein samjhaye hain.

> **Definition:** **Data** kaccha fact hai, jaise text `11/03/2007`. **Information** matlab wala data hai, jaise "yeh ek student ki date of birth hai". Programs data rakhte hain aur use information banate hain.

> **Definition:** **Concept** batata hai ki structure kya karta hai, bina code ke: abstract data type, algorithm, pseudocode. **Mechanism** uska chalne wala roop hai: C++ type aur us pe kaam karne wala program.

### Data structures aur algorithms kyun padhein?

Dictionary mein jaldi dhoondh paate ho kyunki words sorted hain. Unsorted hoti toh page by page padhna padta. City map jagahon ko points aur sadkon ko lines ki tarah rakhta hai, toh raasta mil jaata hai. Data structure tay karta hai ki data kaise rahe, aur algorithm tay karta hai ki kaise use ho. Dono milke program ko tez aur bade data ke layak banate hain.

**Case study: library.** Librarian ko title se kitaab dhoondhni hai, nayi kitaab jodni hai aur kharab kitaab hatani hai.

| Concept (kya karna hai) | Mechanism (kaise hoga) |
|---|---|
| abstract, kisi language pe nirbhar nahi | concrete, ek language mein likha |
| logic ke baare mein | implementation ke baare mein |
| algorithm, abstract data type | program, data structure |

**Data structure chunna.** Pehle problem ke operations likho. Phir poochho: insert sirf shuru mein hote hain ya kabhi bhi? Kya values delete hoti hain? Values order mein padhi jaati hain, ya koi bhi ek jaldi dhoondhni hai?

## Har element pe jaana

> **Definition:** **Traversal** matlab data structure ke har element pe ek baar jaana, order mein. Bill ke saare prices jodna ek traversal hai. n elements ke liye n steps lagte hain.

Array ka zyaadatar kaam yahi hai: har dabbe pe ek baar jao aur kuch karo. Sab jodo, sabse bada dhoondo, kuch gino.

<!-- code: ch02/01_traversal.cpp predict -->

Dhyan do, `best_day` 0 se shuru hota hai, jo ek asli element ka index hai. Koi banayi hui value se shuru karte, toh pakka karna padta ki woh har possible input se chhoti hai. Asli element se shuru karne pe yeh sawaal hi khatam.

## Array memory mein kahan hai: addresses

> **Definition:** Array ke elements memory mein ek ke baad ek rehte hain. **Base address** pehle element ka address hai. Toh a[i] ka address = base + i × size, jahan size ek element ke bytes hain. Isiliye a[i] padhne mein ek hi step lagta hai.

Base 1000 aur 4-byte `int` ho toh a[3] 1000 + 3 × 4 = 1012 pe hai.

> **Definition:** **Two-dimensional array** mein rows aur columns hote hain, jaise mark sheet. Memory ek lambi line hai, toh ise **row-major** (row ke baad row) ya **column-major** (column ke baad column) rakhte hain. C++ row-major use karta hai.

| Order | R rows aur C columns wale array mein a[i][j] ka address |
|---|---|
| row-major | base + (i × C + j) × size |
| column-major | base + (j × R + i) × size |

### Element dhoondhna

> **Definition:** **Address calculation** row aur column se batata hai ki element kahan hai. Koi search nahi, sirf ek multiply aur ek jod.

<!-- flow: array-mem -->

<!-- flow: grid-mem -->

<!-- anim: ds-address -->

<!-- code: ch02/13_addresses.cpp predict -->

**Cost:** O(1).

## Big-O: kaam kaise badhta hai

> **Definition:** **Time complexity** batati hai ki **input size** n badhne pe algorithm ke steps kaise badhte hain. **Big-O notation** us growth ko likhta hai, sirf sabse tez badhne wala hissa rakh ke: O(1), O(n), O(n²). Yeh compare karta hai ki algorithms kaise badhte hain, yeh nahi ki kitne second lete hain.

Big-O ek sawaal ka jawab deta hai: agar input 10 guna bada ho jaaye, toh program kitna zyaada kaam karega?

Upar wale loop ke steps gino. 7 din ke liye 7 steps. Ek saal ke data ke liye 365. Kaam n ke saath seedhi line mein badhta hai, isliye hum likhte hain **O(n)**, "order n". `a[3]` padhna ek hi step hai chahe array kitna bhi bada ho, isliye woh **O(1)** hai.

<!-- flow: bigo-chart -->

<!-- anim: ds-growth -->

Big-O use karne ke liye formulas nahi chahiye. Bas gino ki sabse andar wali line n badhne pe kitni baar chalti hai, aur sabse bada term rakho. Same array pe loop ke andar loop n × n baar chalta hai: O(n²). n = 1,000 ke liye theek hai (das lakh steps), par n = 1,000,000 ke liye bekaar (ek trillion steps).

Ek kaam ka rule: normal computer ek second mein lagbhag 10^8 simple steps karta hai, aur online judges aksar 1 se 2 second dete hain.

| n kitna tak | Aksar kya chalta hai |
|---|---|
| 10 se 20 | O(2^n), har subset try karna |
| 1,000 se 5,000 | O(n²) |
| 100,000 se 1,000,000 | O(n log n) ya O(n) |
| isse bada | O(log n) ya O(1) |

## Beech mein daalna aur hatana

Ticket counter ki line socho. Koi position 1 pe ghus jaata hai, toh position 1 aur uske peeche wale sab ek kadam peeche hatte hain. Position 3 wala chala jaaye, toh uske peeche wale sab ek kadam aage aate hain. Array bilkul aise hi kaam karta hai, isliye beech mein insert ya delete karne mein O(n) moves lagte hain.

<!-- flow: array-shift -->

<!-- anim: shift -->

<!-- code: ch02/02_insert_delete.cpp predict -->

End mein jodna ya hatana kisi ko nahi hilata (sirf n badalta hai), isliye woh O(1) hai. Isi wajah se aage ke chapters doosre structures use karte hain jab beech mein baar baar insert karna ho.

> **Aage chal ke:** `vector` mein `insert` aur `erase` hote hain jo yeh shifting tumhare liye karte hain. Phir bhi woh O(n) hain, kyunki shifting toh ho hi rahi hai.

## Insert aur delete, ek ek case

> **Yahan sab phaste hain: loop ki direction.** Insert mein values **end** se hilana shuru karo. Delete mein **gap** se. Galat direction ek value ko baaki sab pe copy kar deti hai. Insert se pehle full array aur delete se pehle khali array check karo.

### Shuru mein insert

> **Definition:** **Shuru mein insertion** nayi value dabba 0 mein rakhta hai. Pehle se maujood har value ko ek step right jaana padta hai. Array mein ek khali dabba chahiye.

<!-- code: ch02/07_insert_begin.cpp predict -->

**Cost:** n moves, toh O(n).

### End mein insert

> **Definition:** **End mein insertion** nayi value pehle khali dabbe, dabba n, mein rakhta hai. Koi aur value nahi hilti. Yeh sabse sasta insert hai.

<!-- code: ch02/08_insert_end.cpp predict -->

**Cost:** ek step, O(1).

### Kisi bhi position pe insert

> **Definition:** **Position pe insertion** nayi value dabba pos mein rakhta hai, pos 0 se n tak. Pehle pos se aage ki values ek step right jaati hain. Position 0 shuru hai aur position n end.

<!-- code: ch02/09_insert_position.cpp predict -->

**Cost:** n - pos moves, worst case O(n).

### Shuru se delete

> **Definition:** **Shuru se deletion** dabba 0 ki value hatata hai. Gap bharne ke liye baaki har value ek step left aati hai. Phir n 1 ghatta hai.

<!-- code: ch02/10_delete_begin.cpp predict -->

**Cost:** n - 1 moves, toh O(n).

### End se delete

> **Definition:** **End se deletion** aakhri value hatata hai. Sirf n badalta hai, kuch nahi hilta. Purani value memory mein rehti hai par use nahi hoti.

<!-- code: ch02/11_delete_end.cpp predict -->

**Cost:** ek step, O(1).

### Kisi bhi position se delete

> **Definition:** **Position se deletion** dabba pos ki value hatata hai, pos 0 se n - 1 tak. Uske baad wali values ek step left aati hain. Phir n 1 ghatta hai.

<!-- code: ch02/12_delete_position.cpp predict -->

**Cost:** n - pos - 1 moves, worst case O(n).

### Arrays: fayde, seemayein aur use

| Fayde | Seemayein |
|---|---|
| koi bhi element index se O(1) mein | size fixed hai |
| use karna aasan | insert aur delete mein shifting |
| har element pe extra memory nahi | saare elements ek type ke |
| padosi memory mein saath rehte hain | khali dabbe waste |

Arrays marks aur records, sensor readings, tables aur matrices, aur photo ke pixels rakhte hain. Stack, queue, heap aur hash table sab inpe ban sakte hain.

## Asli numbers se Big-O dekho

Linear aur binary search Chapter 8 mein poori sikhayi jaati hain. Yahan sirf unke steps gino: linear search ek ke baad ek dabba dekhta hai, binary search sorted array ko aadha karta hai.

Yeh program 10 se das lakh elements tak ke arrays ke liye ginta hai ki har search worst case mein kitne comparisons karta hai.

<!-- code: ch02/05_count_steps.cpp predict -->

```
n=10  linear=10  binary=4
n=100  linear=100  binary=7
n=1000  linear=1000  binary=10
n=100000  linear=100000  binary=17
n=1000000  linear=1000000  binary=20
```

Das lakh elements, aur binary search ko sirf 20 baar dekhna pada. Har baar bacha hua aadha hota hai, aur das lakh ko 1 tak pahunchne se pehle lagbhag 20 baar hi aadha kar sakte ho. Yeh ginti log₂ n hai, isliye binary search **O(log n)** hai.

> **Definition:** **log₂ n** (n ka log base 2) batata hai ki n ko 1 tak pahunchne se pehle kitni baar aadha kar sakte ho. log₂ 8 = 3 kyunki 8 → 4 → 2 → 1, aur log₂ 10,00,000 lagbhag 20 hai. Jab bhi algorithm har step pe problem aadhi karta hai, yeh aata hai.

<!-- anim: ds-race -->

## Big-O, Big-Ω aur Big-Θ

> **Definition:** **Upper bound** woh limit hai jiske upar cost kabhi nahi jaati; **lower bound** woh jiske neeche kabhi nahi jaati. Big-O upper bound deta hai, Big-Ω lower bound, aur Big-Θ dono ek saath. Jaise kehna ki safar mein zyaada se zyaada, kam se kam, ya lagbhag itna time lagta hai.

Big-O ki baat sab karte hain, par uske do saathi bhi hain. Har ek usi algorithm ke baare mein alag sawaal ka jawab deta hai.

| Notation | Aise padho | Kya batata hai | Linear search |
|---|---|---|---|
| **O** (Big-O) | "zyaada se zyaada" | upper bound: isse tez kabhi nahi badhta | O(n): n checks se zyaada kabhi nahi |
| **Ω** (Big-Omega) | "kam se kam" | lower bound: isse dheere kabhi nahi badhta | Ω(1): 1 check se kam kabhi nahi |
| **Θ** (Big-Theta) | "bilkul aisa hi" | tight bound: O aur Ω ek hi baat kehte hain | iska worst case Θ(n) hai |

Phone ki battery estimate socho: "zyaada se zyaada 2 ghante" (O), "kam se kam 1 ghanta" (Ω). Jab dono same bolein, "lagbhag 2 ghante", toh woh Θ hai.

Ek hi algorithm alag inputs pe alag tarah chalta hai, isliye hum cases ki baat bhi karte hain:

- **Best case:** sabse lucky input. Linear search ko target pehle dabbe mein mil gaya: 1 check.
- **Average case:** normal input. Target beech mein kahin hai: lagbhag n/2 checks, jo phir bhi n ki tarah badhta hai.
- **Worst case:** sabse unlucky input. Target hai hi nahi: n checks.

Jab log kehte hain "linear search O(n) hai", toh unka matlab worst case hota hai. Interviews aur online judges worst case ki parwaah karte hain, kyunki judge wahi input try karega jo sabse zyaada dard de.

<!-- anim: ds-cases -->

## Code se cost padhna

Program ke loops dekhke uski cost pata kar sakte ho.

| Code ki shape | Rule | Cost |
|---|---|---|
| ek simple statement | n pe nirbhar nahi | O(1) |
| n chakkar wala ek loop | chakkar × body ki cost | O(n) |
| ek ke baad ek do loops | jodo, bada rakho | O(n) |
| loop ke andar loop | multiply karo | O(n²) |
| if / else | mehengi branch lo | jo badi ho |
| bacha hua aadha karna | kitni baar aadha hua gino | O(log n) |

### Loop ke steps ginna

> **Definition:** **Program analysis** matlab ginna ki n badhne pe code kitne steps leta hai. Loops ginte ho, computer ki speed nahi.

<!-- code: ch02/14_loop_rules.cpp predict -->

**Cost:** n = 4 pe 4, 8, 16, 6 aur 2 steps. n = 8 try karke compare karo.

> **Definition:** **Simplifying rules** cost ko chhota karte hain. Constants hatao: O(5n) matlab O(n). Jod mein sabse bada term rakho: O(n² + n) matlab O(n²). f O(g) ho aur g O(h), toh f O(h) hai. Andar wale hisson ki cost multiply hoti hai.

> **Definition:** **Little-o** sakht upper bound hai: f o(g) hai jab f, g se dheere badhe, kabhi barabar nahi. n o(n²) hai. n O(n) hai par o(n) nahi.

**Tez computer ya behtar algorithm?** 10 guna tez computer lo. Utne hi ek ghante mein O(n) program 10 guna zyada input sambhalta hai. O(n²) program sirf lagbhag 3 guna. O(2ⁿ) program lagbhag 3 values zyada. Behtar algorithm jeetta hai.

> **Definition:** Kuch programs mein alag size ke **do inputs** hote hain, jaise P pixels aur C colours. Dono letters rakho: har pixel ginna aur phir har colour print karna O(P + C) hai.

### Algorithm analysis ke aur ideas

> **Definition:** **Model of computation** woh simple computer hai jise ginte waqt maante hain. Ek baar mein ek instruction, har simple instruction ek time unit, aur memory kaafi badi.

> **Definition:** **Worst case** sabse mushkil input ki cost hai, **best case** sabse aasan ki, aur **average case** aam inputs ki. Yeh input chunne ke baare mein hain. Big-O, Ω aur Θ bound ki kism ke baare mein.

> **Definition:** **Amortized analysis** lambi operations series pe cost ka average leta hai. `vector` badhte waqt kabhi kabhi sab copy karta hai, phir bhi kai calls pe ek `push_back` average O(1) hai.

> **Definition:** **Problem ka upper bound** uske liye sabse achhe maaloom algorithm ki cost hai. **Lower bound** woh cost hai jise koi algorithm nahi hara sakta. n inputs padhne mein kam se kam n steps lagte hain.

> **Definition:** **Estimate** jaldi wala mota hisaab hai. Zaroori cheezein chuno, formula likho, numbers daalo. Ek second mein 10 crore simple steps ho toh O(n²) program mein n = 10000 lagbhag 1 second leta hai.

> **Definition:** **Space/time trade-off**: zyada memory lekar program aksar tez ho sakta hai, jaise answers ki table, ya zyada kaam karke memory bachti hai.

## Complexity ki seedhi

Yeh woh complexities hain jo tumhe baar baar milengi, sabse dheere badhne wali se sabse tez badhne wali tak:

| Complexity | Naam | Aam code | n = 1,000 ka matlab lagbhag |
|---|---|---|---|
| O(1) | constant | `a[i]`, ek formula | 1 step |
| O(log n) | logarithmic | binary search, aadha karna | 10 steps |
| O(n) | linear | ek loop | 1,000 steps |
| O(n log n) | linearithmic | achhi sorting (merge sort) | 10,000 steps |
| O(n²) | quadratic | loop ke andar loop | 10 lakh steps |
| O(n³) | cubic | teen nested loops | 100 crore steps |
| O(2ⁿ) | exponential | har subset try karna | universe ke atoms se bhi zyaada |
| O(n!) | factorial | har order try karna | usse bhi zyaada |

Har shape asli code mein, apne steps khud ginte hue:

<!-- code: ch02/06_growth.cpp predict -->

Jab bhi n double hota hai, log wali ginti sirf 1 badhti hai, n wali double hoti hai, aur n² wali 4 guna. Seedhi ka poora idea yahi hai.

<!-- anim: ds-bigo -->

Code padhne ke do jaldi wale rules:

- Loops **ek ke baad ek** jud jaate hain: n ka loop, phir m ka loop, matlab O(n + m).
- Loops **ek ke andar ek** multiply hote hain: n ke loop ke andar m ka loop, matlab O(n × m).

Aur chhoti cheezein hata do: O(2n + 5) bas O(n) hai, aur O(n² + n) bas O(n²). n bada hone pe sirf sabse tez badhne wala hissa matter karta hai.

## Space complexity

> **Definition:** **Space complexity** batati hai ki n badhne pe program ko kitni extra memory chahiye, input ko chhod ke. Kuch extra variables O(1) lete hain, jabki input jitna doosra array O(n) leta hai.

Sirf time hi cost nahi hai. Memory bhi limited hai.

| Code | Extra memory | Space |
|---|---|---|
| ek `total` variable se array ka sum | ek number | O(1) |
| array ko doosre array mein copy karna | n numbers | O(n) |
| n × n ki 2D table | n² numbers | O(n²) |

Judge memory limit bhi deta hai, aksar 256 MB. Ek `int` 4 bytes ka hai, toh 256 MB mein lagbhag 6.4 crore ints aate hain. n = 10^6 ke saath O(n) ke liye kaafi hai, par n = 10^5 pe n × n table ke liye bilkul kam.

<!-- extra -->
## Quick quiz

1. Record ho sakne wale kacche facts ko kya kehte hain?
2. Kaunsa linear nahi: array, stack, tree ya queue?
3. A[i] ke address ka formula do.
4. A[i] padhne ki cost kya hai?
5. Array ke shuru mein insert ki cost?
6. Binary search se pehle kya zaroori hai?
7. Binary search ka worst case?
8. Kaunsa sort har case mein O(n log n): bubble, insertion, merge ya selection?
9. Program chalte waqt kaun badh sakta hai: array ya linked list?

**Answers:** (1) data, (2) tree, (3) base + i × size, (4) O(1), (5) O(n), (6) array sorted ho, (7) O(log n), (8) merge sort, (9) linked list.

<!-- /extra -->
<!-- extra -->
## Nayi problem pe kaise attack karein

Jab problem nayi lage, har baar yahi paanch steps lo:

1. **Samjho.** Problem apne shabdon mein bolo. Kya andar aata hai, kya bahar jaata hai?
2. **Examples.** Do chhote examples haath se solve karo, ek edge case ke saath.
3. **Brute force.** Sabse simple solution likho jo pakka sahi ho, chahe slow ho. Uska Big-O note karo.
4. **Optimize.** Constraints dekho. Brute force slow hai, toh socho kaunsi property (sorted? chhoti values?) kaam bachane deti hai.
5. **Test.** Apne examples aur edge-case checklist chalao.

Practice set ki "Do gifts, exact budget" pe dekho. Gift ke prices sorted hain, aur do aise gifts chahiye jinki keemat exactly k ho.

1. Samjho: kya do alag positions hain jinke prices ka sum k hai?
2. Examples: prices `1 3 4 5 8`, k = 9 pe YES (1 + 8 ya 4 + 5). Prices `5`, k = 10 pe NO (sirf ek gift).
3. Brute force: do loops se har pair try karo. Yeh O(n²) hai: n = 1,000 ke liye theek, n = 100,000 ke liye bahut slow.
4. Optimize: array sorted hai. Ek ungli sabse saste gift pe rakho aur ek sabse mehenge pe. Sum chhota hai? Use badhane ka ek hi tareeka hai, left ungli ko right le jao. Bada hai? Right ungli ko left. Har step ek ungli hilata hai, isliye O(n).
5. Test: ek gift, do barabar gifts jo k banate hain, negative prices.

> **Definition:** **Two-pointer** technique mein same array pe do indexes rakhte hain, aksar ek har end pe, aur jo dikhe uske hisaab se unhe ek doosre ki taraf le jaate hain. Ek pass do nested loops ki jagah le leta hai. Pair-sum problem mein yeh isliye chalta hai kyunki array sorted hai.

Yeh ungli wala trick aage ke chapters mein baar baar aayega.

```text
ALGORITHM PairWithSum(a, n, k)     (a is sorted)
  i ← 0
  j ← n - 1
  WHILE i < j
    IF a[i] + a[j] = k
      RETURN true
    ELSE IF a[i] + a[j] < k
      i ← i + 1
    ELSE
      j ← j - 1
    END IF
  END WHILE
  RETURN false
```

<!-- flow: pair-sum -->

<!-- /extra -->
## Yeh kahan dikhta hai

Phone ki photo gallery ek bada array hai: photo 250 pe tap karo aur woh turant khulti hai, kyunki seedha us index pe jump hota hai. Contacts app mein "Ra" se shuru hone wale naam sorted list pe binary search se milte hain. Aur 1 se 100 ke beech number guess karne mein "bada" aur "chhota" hints ke saath kabhi 7 se zyaada guess nahi lagte. Yeh bhi binary search hai.

<!-- extra -->
## Array, vector, ya kuch aur?

| | normal array `int a[100]` | `vector<int>` |
|---|---|---|
| size | code likhte waqt fixed | badhta aur ghatta hai |
| `a[i]` | O(1) | O(1) |
| end mein jodna | `a[n] = x; n++;` agar jagah ho | `push_back` se O(1) |
| beech mein daalna | O(n), haath se shift | `insert` se O(n) |
| apna size jaanta hai | nahi | haan, `a.size()` |

Normal array se shuru karo. `vector` tabhi lo jab list badhni ya ghatni ho.

<!-- /extra -->
<!-- extra -->
## Pattern cards

> **Pattern:** sorted array + value ya position dhoondni hai → binary search, O(log n).

> **Pattern:** sorted array + diye hue sum wala pair dhoondna hai → dono ends se two pointers, O(n).

> **Pattern:** ek pass mein "sabse bada / sabse chhota / gino" → loop karte hue answer update karte raho, O(n).

> **Pattern:** loops ek ke baad ek → jodo (O(n + m)); loops ek ke andar ek → multiply (O(n × m)).

> **Pattern:** n 10^5 tak aur tumhare idea mein do nested loops hain → yeh O(n²) hai, shayad slow. O(n log n) ya O(n) dhoondo.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- n = 1, aur n = 0 agar allowed ho
- target pehla element hai, aakhri hai, ya hai hi nahi
- saare elements same hain
- saari values negative (kahin tumhara "best" galti se 0 se toh shuru nahi?)
- sabse badi allowed values (kya sum `int` ko overflow karta hai?)

<!-- /extra -->
<!-- extra -->
## Practice

Ladder easy se medium jaati hai. Order mein solve karo, khaali file se, aur submit karne se pehle edge-case checklist chalao.

<!-- practice: ch02 -->

<!-- /extra -->