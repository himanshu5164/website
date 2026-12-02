# Chapter 4: Recursion

## Gudiya ke andar gudiya

Russian doll kholo toh andar ek chhoti doll milti hai. Use kholo toh aur chhoti. Tum baar baar wahi kaam karte ho, "doll kholo", har baar ek chhoti doll pe, jab tak woh sabse chhoti doll na aa jaaye jo khulti hi nahi. Phir ruk jaate ho.

> **Definition:** **Recursion** matlab ek problem ko solve karna uske hi chhote version ko pehle solve karke. **Recursive function** woh function hai jo khud ko call karta hai. Har call kam data pe kaam karti hai jab tak answer saaf na ho jaaye.

Tumhare computer ke folders bhi aise hi kaam karte hain. Folder ka size nikaalne ke liye uski files ke size jodo plus uske andar ke har folder ka size, aur un sabka size bhi isi tareeke se nikalta hai.

## Recursion ke do rules

Har recursive function ke do hisse chahiye:

> **Definition:** **Base case** problem ka sabse chhota version hai, itna chhota ki function ko dobara call kiye bina seedha answer de sakein. **Recursive case** baaki sab hai: yeh chhote input pe function call karta hai aur us answer ko use karta hai. Base case ke bina calls kabhi nahi rukti aur program crash ho jaata hai.

Inme se ek bhi hissa missing ho toh function toot jaata hai. Base case nahi toh kabhi rukta nahi. Chhota input nahi toh base case ke kabhi paas nahi aata.

<!-- code: ch04/01_countdown.cpp predict -->

`countdown(3)` 3 print karta hai aur `countdown(2)` call karta hai, jo 2 print karke `countdown(1)` call karta hai, jo 1 print karke `countdown(0)` call karta hai. Woh base case pe pahunchta hai, Liftoff! print karta hai aur ruk jaata hai.

## Answer wapas paana: factorial

5! ("5 factorial" padho) = 5 × 4 × 3 × 2 × 1 = 120. Dhyan do, 5! = 5 × 4!. Bada answer chhote answer se banta hai, aur recursion ko bilkul yahi shape pasand hai.

<!-- code: ch04/02_factorial.cpp predict -->

### Dry run

`factorial(4)` pehle neeche base case tak jaata hai, phir answers upar wapas aate hain:

| step | call | kya karta hai |
|---|---|---|
| 1 | factorial(4) | factorial(3) chahiye, rukta hai |
| 2 | factorial(3) | factorial(2) chahiye, rukta hai |
| 3 | factorial(2) | factorial(1) chahiye, rukta hai |
| 4 | factorial(1) | base case: 1 return karta hai |
| 5 | factorial(2) | 1 milta hai, 2 × 1 = 2 return |
| 6 | factorial(3) | 2 milta hai, 3 × 2 = 6 return |
| 7 | factorial(4) | 6 milta hai, 4 × 6 = 24 return |

Neeche jaate waqt (steps 1 se 4) sirf sawaal puchhe jaate hain. Saara multiply upar wapas aate waqt hota hai (steps 5 se 7).

## Call stack

Computer ko kaise yaad rehta hai ki factorial(4), factorial(3) ka intezaar kar raha hai, jo factorial(2) ka intezaar kar raha hai? Woh ek dher rakhta hai.

> **Definition:** **Call stack** un function calls ka dher hai jo shuru ho chuki hain par khatam nahi hui. Har call ko apna **stack frame** milta hai: memory ka ek chhota block jisme us call ke parameters aur local variables hote hain. Nayi call upar aati hai; call return ho toh uska frame hat jaata hai aur neeche wali call aage chalti hai.

Isi liye `factorial` ki har call ka apna `n` hota hai. Woh ek doosre ko overwrite nahi karte, kyunki har ek apne frame mein rehta hai.

<!-- flow: call-stack -->

<!-- anim: ds-recursion -->

> **Yahan sab phaste hain: base case nahi toh crash.** Function kabhi base case tak na pahunche, toh calls tab tak jamaa hoti rehti hain jab tak call stack ki memory khatam na ho jaaye. Is crash ko **stack overflow** kehte hain, aur judge pe yeh runtime error dikhta hai (aksar exit code 139). Recursion sahi ho par bahut gehri ho tab bhi yahi hota hai: kuch lakh frames bahut zyaada ho sakte hain. Check karo ki har raasta base case tak pahunche, aur har call pe input sach mein chhota ho.

**Space cost:** recursion memory mein free nahi hai. factorial(n) ke sabse gehre point pe stack pe n frames hote hain, isliye uski extra space O(n) hai, bhale hi woh koi array nahi banata.

## Array pe recursion

Yeh raha array ka sum, recursion se. Idea wahi hai: n dabbon ka sum = pehle n - 1 dabbon ka sum plus aakhri dabba.

<!-- code: ch04/03_sum_array.cpp predict -->

Recursive function likhte waqt us pe bharosa karo. `sum(a, n - 1) + a[n - 1]` wali line likhte waqt har call ko dimaag mein follow mat karo. Maan lo `sum(a, n - 1)` chhote array ka sahi answer pehle se de raha hai, aur bas yeh pucho: "agar yeh sach hai, toh kya meri line sahi hai?" Base case sahi ho aur har call chhoti ho, toh poora function chalta hai.

## Fast power: har baar aadha

2^10 nikaalne ke liye 2 ko khud se 10 baar multiply kar sakte ho: O(n). Recursion tez tareeka deta hai. 2^10 = 2^5 × 2^5, toh 2^5 ek baar nikaalo aur square karo. Aur 2^5 = 2^2 × 2^2 × 2, kyunki 5 odd hai.

<!-- code: ch04/04_power.cpp predict -->

Har call pe exponent aadha hota hai, isliye 2^62 sirf 7 calls leta hai. Yeh wahi aadha karna hai jo binary search mein dekha tha, isliye fast power O(log n) hai.

> **Yahan sab phaste hain:** `long long half = power(a, b / 2);` likho aur phir `half * half` use karo. Agar `power(a, b / 2) * power(a, b / 2)` likha, toh function har level pe khud ko do baar call karta hai aur saari speed chali jaati hai.

## Jab recursion phat jaaye: Fibonacci

> **Definition:** **Fibonacci numbers** 0, 1 se shuru hote hain, aur har agla number pichhle do ka sum hai: 0, 1, 1, 2, 3, 5, 8, 13, ... Toh fib(n) = fib(n - 1) + fib(n - 2). Pehle do numbers, 0 aur 1, base cases hain.

Yeh rule seedha code ban jaata hai, par calls ki ginti dekho:

<!-- code: ch04/05_fibonacci.cpp predict -->

Calls tezi se badhti hain: 1, 3, 5, 9, 15. Loop mein 5 ko 30 kar do toh akela fib(30) 26 lakh calls leta hai. Calls ko tree ki tarah banao toh wajah dikhti hai:

> **Definition:** **Recursion tree** har call ko ek box ki tarah dikhata hai, jisse lines neeche un calls tak jaati hain jo woh karta hai. Base cases sabse neeche hote hain. Isse dikhta hai kitni calls hoti hain aur kaunsi repeat hoti hain.

<!-- anim: fib-tree -->

fib(5), fib(2) ko teen alag baar nikaalta hai, aur har baar wahi kaam dobara hota hai. Har call do aur calls karti hai, isliye tree har level pe lagbhag double hota hai: O(2ⁿ).

## Two pointers ke saath recursion

Chapter 3 ka palindrome check bhi recursion mein fit hota hai. Word palindrome hai agar bahar ke letters match karein aur andar wala hissa bhi palindrome ho.

<!-- code: ch04/06_palindrome_rec.cpp predict -->

Base case `i >= j` hai: zero ya ek letter bacha, jo dono taraf se hamesha same padha jaata hai.

## Recursion ya loop?

Jo kuch loop se ho sakta hai, woh recursion se bhi ho sakta hai, aur ulta bhi. Jo padhne mein aasaan ho woh chuno.

| | loop | recursion |
|---|---|---|
| ginna, jodna, array pe ek pass | aasaan | chalta hai, par O(n) stack leta hai |
| problems jo apni hi chhoti copies mein toot jaati hain (trees, "har choice try karo", divide and conquer) | mushkil | natural |
| bahut gehra input (n = 10^6) | safe | stack overflow ho sakta hai |

Chapter 5 se (merge sort) aur khaas kar trees mein (Chapter 9), recursion natural tool hai.

<!-- extra -->
## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ki "Climbing the stairs" pe: n seedhiyan, ek baar mein 1 ya 2, kitne tareekon se chadh sakte ho?

1. Samjho: 1 aur 2 ke kitne alag sequences hain jinka sum n ho.
2. Examples: n = 3 ke 3 tareeke (1+1+1, 1+2, 2+1). n = 1 ka 1 tareeka, n = 2 ke 2.
3. Brute force: har sequence ki list banao. Yahan recursion yahi karta hai.
4. Optimize: aakhri move dekho. Woh 1 tha (seedhi n - 1 se) ya 2 (seedhi n - 2 se). Toh ways(n) = ways(n - 1) + ways(n - 2), base cases ways(1) = 1 aur ways(2) = 2. Yeh phir se Fibonacci hai, toh O(2ⁿ): n = 30 ke liye theek, n = 60 ke liye bahut slow.
5. Test: n = 1, n = 2, aur sabse bada allowed n.

<!-- /extra -->
## Yeh kahan dikhta hai

File explorer mein folder ka size recursion se nikalta hai, folder dar folder. Text editor ka undo ek stack use karta hai, wahi structure jo call stack ka hai. Chess program sochta hai "main yahan chalun, phir woh wahan chalega, phir main..." har future move ke liye wahi function call karke. Aur Chapter 5 ka merge sort list ko aadhe mein todke, har aadhe ko recursion se sort karta hai.

<!-- extra -->
## Pattern cards

> **Pattern:** n ka answer n - 1 ke answer se banta hai (factorial, sum, countdown) → recursion, base case 0 ya 1 pe, O(n) time aur O(n) stack.

> **Pattern:** problem aadhi ho sakti hai (power, binary search) → aadhe input pe ek baar call, O(log n).

> **Pattern:** har step pe do choices (fib, stairs, 0 ya 1) → do recursive calls, lagbhag O(2ⁿ). n ≤ 25 tak theek.

> **Pattern:** "har possibility print karo" (saari binary strings) → recursion jo ek choice leta hai, baaki ke liye khud ko call karta hai, phir agli choice try karta hai.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- sabse chhota input: n = 0 aur n = 1 (kya dono ke liye base case sahi hai?)
- kya har call sach mein chhoti hoti hai? (n - 1, n nahi)
- sabse bada n: kya answer `long long` mein fit hota hai? Stack kitna gehra jaata hai?
- do recursive calls: kya input O(2ⁿ) ke liye kaafi chhota hai?
- string pe recursion: `string s` bhejne se har call pe copy banti hai; badi strings ke liye `const string& s` use karo

<!-- /extra -->
<!-- extra -->
## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch04 -->

<!-- /extra -->