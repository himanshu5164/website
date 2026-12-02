# Chapter 1: DSA ke liye C++ basics

## Shopping cart

Tum online cart mein teen cheezein daalte ho: ₹120 ki notebook, ₹45 ka pen aur ₹300 ka bag. Palak jhapakte hi app neeche ₹465 dikha deta hai. Us number ke peeche ek chhota sa program hai: woh prices ki list rakhta hai, list mein chalta hai, aur har price jodta jaata hai. Values store karna, input padhna, ek step repeat karna, aur aisi list rakhna jo badh sake: is ek chhote kaam mein is chapter ki saari cheezein aa jaati hain.

> **Definition:** **Algorithm** steps ki ek tay list hai jo ek problem solve karti hai, jaise "0 se shuru karo, har price jodo, total dikhao". **Program** woh algorithm hai jo aisi language mein likha ho jise computer chala sake, jaise C++. Recipe roz ka algorithm hai: wahi steps wahi order mein, toh wahi dish.

> **Definition:** **Data structure** data ko memory mein jamaane ka tareeka hai taaki tumhe jo kaam chahiye (dhoondhna, jodna, hatana) woh tez ho. DSA ka matlab hai **data structures and algorithms**. Contacts list aur ticket queue alag tarah se jamaaye jaate hain kyunki unka kaam alag hai.

Yeh chapter sirf utna C++ sikhata hai jitna data structures aur algorithms ke liye chahiye. Coding mein naye ho? Aaram se padho aur har example khud type karo, kyunki type karne se hi yaad rehta hai. Thoda C++ aata hai? Jaldi padh lo, par har "Yahan sab phaste hain" box pe ruko. Wahi bugs tests aur interviews mein marks katwaate hain.

## Algorithm, pseudocode aur flowchart

Achhe programmers type karne se pehle plan karte hain. Pehle steps nikaalte hain (algorithm), unhe pseudocode mein likhte hain ya flowchart banate hain, aur tab C++ likhte hain.

### Algorithm

Matlab tumne chapter ke shuru mein dekha: steps ki tay list jo problem solve kare. Recipe khana banane ka algorithm hai. Achhe algorithm ki paanch properties hoti hain:

| Property | Matlab |
|---|---|
| Input | zero ya zyaada values leta hai |
| Output | kam se kam ek result deta hai |
| Definiteness | har step saaf hai aur uska ek hi matlab hai |
| Finiteness | limited steps ke baad ruk jaata hai |
| Effectiveness | har step itna simple hai ki sach mein kiya ja sake |

Do numbers mein se bada dhoondhne ka algorithm, saade steps mein:

1. Start.
2. Do numbers padho, a aur b.
3. Agar a, b se bada hai toh a print karo. Warna b print karo.
4. Stop.

### Pseudocode

> **Definition:** **Pseudocode** chhoti, code jaisi English mein likha algorithm hai. Iska koi sakht grammar nahi aur computer ise chala nahi sakta. Yeh insaanon ke liye likha jaata hai.

| Likho | Matlab |
|---|---|
| `START / STOP` | algorithm kahan shuru aur khatam hota hai |
| `INPUT x` | x mein value padho |
| `PRINT x` | x dikhao |
| `x ← 5` | x mein 5 rakho |
| `IF ... ELSE ... END IF` | do raaston mein se ek chuno |
| `FOR ... END FOR` | pata hai kitni baar, utni baar repeat karo |
| `WHILE ... END WHILE` | jab tak condition true hai, repeat karo |
| `RETURN x` | answer wapas do |

1 se n tak numbers jodne ka pseudocode:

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

> **Definition:** **Flowchart** algorithm ki picture hai. Har step ek shape hai, aur arrows batate hain agla step kaunsa hai. Code likhne se pehle tum program ka raasta ungli se follow kar sakte ho.

<!-- flow: symbols -->

| Shape | Naam | Kis liye |
|---|---|---|
| gol kinare wala dabba | Start / Stop | pehla aur aakhri step |
| tedha dabba | Input / Output | padhna aur print karna |
| rectangle | Process | calculate karna ya value rakhna |
| diamond | Decision | haan ya na wala sawaal; isse do arrows nikalte hain |
| arrow | Flow line | steps ka order |

Har algorithm teen patterns se banta hai: sequence, decision aur loop.

**Sequence: ek ke baad ek step**

```text
ALGORITHM AddTwo
START
  INPUT a, b
  sum ← a + b
  PRINT sum
STOP
```

<!-- flow: sequence -->

**Decision: raasta chuno**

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

**Loop: steps repeat karo**

Yeh upar wala `SumToN` pseudocode hai. Jo arrow wapas diamond pe jaata hai wahi loop hai.

<!-- flow: loop -->

### Plan se code tak

Ab wahi loop C++ mein. Pseudocode se line by line compare karo:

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

| Tool | Kaisa dikhta hai | Kab best |
|---|---|---|
| Algorithm | saade shabdon mein numbered steps | problem ko sochne ke liye |
| Pseudocode | chhoti code jaisi lines | code se pehle plan, interviews |
| Flowchart | shapes aur arrows | branches aur loops dekhne ke liye |
| Program | C++ | computer pe chalane ke liye |

Ab se is book ke har program ke code se theek pehle uska algorithm pseudocode mein milega.

## Tumhara pehla program

> **Definition:** C++ code bas text hai. **Compiler** (jaise g++) use aise program mein badalta hai jise computer chala sake. Is step ko **compiling** kehte hain, aur program tabhi chalta hai jab woh bina errors ke compile ho jaaye.

<!-- code: ch01/01_hello.cpp predict -->

Line by line:

- `#include <iostream>` input aur output ke tools laata hai (`cin` aur `cout`).
- `using namespace std;` ki wajah se `std::cout` ki jagah sirf `cout` likh sakte ho. Apni `.cpp` files mein theek hai. Aage header files mein mat likhna.
- `int main()` se program shuru hota hai. `return 0;` system ko batata hai "ho gaya, koi problem nahi".
- `cout << ... << "\n";` values print karta hai. `"\n"` nayi line pe le jaata hai.

> **Pehle guess karo.** Ek aadat jo bahut kaam aati hai: program run karne se pehle guess karo ki woh kya print karega. Sahi nikla, toh badhiya. Galat nikla, toh tumhe pata chal gaya ki kaunsa idea dobara dekhna hai. Website pe runner tumhara guess maangta hai aur khud check karta hai.

## Variables aur types

> **Definition:** **Variable** memory mein ek naam wala dabba hai jisme ek value rehti hai, jaise `seats` mein 72. Uska **data type** (ya bas **type**) tay karta hai ki dabbe mein kis tarah ki value aayegi aur dabba kitna bada hoga. Dabbe ki value baad mein badal sakte ho, uska type nahi.

| Type | Kya rakhta hai | Example | Range (lagbhag) |
|---|---|---|---|
| `int` | poore numbers | `int seats = 72;` | -2.1 × 10^9 se 2.1 × 10^9 |
| `long long` | bade poore numbers | `long long views = 7140000000;` | -9.2 × 10^18 se 9.2 × 10^18 |
| `double` | decimal numbers | `double price = 199.50;` | lagbhag 15 sahi digits |
| `char` | ek character | `char grade = 'A';` | ek letter, digit ya symbol |
| `bool` | true ya false | `bool is_open = true;` | 1 ya 0 print hota hai |
| `string` | text | `string city = "Pune";` | kitna bhi lamba |

<!-- anim: types-boxes -->

<!-- code: ch01/02_variables.cpp predict -->

> **Yahan sab phaste hain: integer overflow.** `int a = 100000; int b = a * a;` se 10,000,000,000 nahi aata. Asli answer `int` ke liye bahut bada hai, toh kachra aata hai, aur program chalte waqt C++ koi warning nahi deta. Jab problem kahe ki values 10^9 tak hain aur tum unhe jod ya multiply kar rahe ho, toh unhe shuru se hi `long long` mein rakho, jaise `long long a = 100000;`. Tab `a * a` fit ho jaata hai.

## Input padhna aur steps repeat karna

> **Definition:** **Input** woh data hai jo program padhta hai, yahan `cin` se. **Output** woh hai jo woh print karta hai, yahan `cout` se. Calculator tumhare numbers input leta hai aur total output dikhata hai.

Coding sites pe input ek fixed shape mein aata hai. Yahan pehli line batati hai ki kitne numbers aa rahe hain, aur doosri line mein woh numbers hain.

```
5
10 20 30 40 50
```

Yeh program woh input padhta hai aur sum print karta hai:

<!-- code: ch01/03_input_sum.cpp -->

`cin >> n;` ek value padhta hai aur spaces aur nayi lines khud skip kar deta hai. Toh farak nahi padta ki numbers ek line mein aaye ya paanch mein.

> **Definition:** **Loop** code ke ek hi block ko baar baar chalata hai. Har round ko **iteration** kehte hain. Kuch fixed baar repeat karna ho toh aksar `for` loop use hota hai.

`for` loop ke teen hisse hain: shuru (`int i = 0`), kab tak chalna hai (`i < n`), aur har baar kya badhana hai (`i++`). Yeh body ko exactly `n` baar chalata hai, aur `i` 0, 1, 2 karte hue `n - 1` tak jaata hai. 0 se ginna zaroori hai, kyunki arrays aur vectors bhi 0 se ginte hain.

> **Definition:** **Condition** aisa sawaal hai jiska jawab true ya false ho, jaise `i < n` ya `a == b`. `if` apna block tabhi chalata hai jab condition true ho. Condition false ho toh `else` block chalta hai.

`if (condition) { ... } else { ... }` do raaston mein se ek chunta hai. Ab se lagbhag har program mein yeh dikhega.

## Functions: photocopy ya original

> **Definition:** **Function** code ka ek naam wala tukda hai jise tum baar baar call kar sakte ho. Jo values andar bhejte ho woh uske **parameters** hain (function ke andar ke naam) ya **arguments** (call mein di gayi asli values). `return` se jo value wapas aati hai woh uski **return value** hai.

Function mein value kaise bhejte ho, us se tay hota hai ki function tumhari value badal sakta hai ya nahi.

Apni notebook socho. Dost ko photocopy doge, toh woh jo bhi likhe, photocopy pe hi rahega. Original de diya, toh uski likhawat ab tumhari notebook mein hai. C++ mein normal tareeke se bhejne pe photocopy jaati hai. `&` lagane se original jaata hai. Ise reference kehte hain.

> **Definition:** **Pass by value** function ko copy deta hai, isliye badlaav function ke andar hi rehte hain. **Pass by reference** (`int& x`) function ko asli variable doosre naam se deta hai, isliye badlaav caller tak pahunchte hain. Woh doosra naam **reference** hai.

<!-- anim: copy-vs-ref -->

<!-- code: ch01/04_functions_refs.cpp predict -->

Reference tab use karo jab function ko caller ka variable badalna ho (jaise `swap_values`), ya jab function ko ek se zyaada badlaav wapas dene hon.

## vector: list jo badh sakti hai

> **Definition:** **Vector** ek hi type ki values ki list hai jo program chalte waqt badh aur ghat sakti hai. Array ki tarah, iske elements ke indexes 0 se hote hain. Ise tab use karo jab pehle se pata na ho kitni values aayengi.

Normal array ka size fixed hota hai. `vector` `push_back` se badhta hai aur `pop_back` se chhota hota hai. Normal arrays Chapter 2 mein aate hain, aur zyaadatar wahi use karoge. `vector` tabhi lo jab list sach mein badhni ya ghatni ho, jaise shopping cart jisme items judte rehte hain.

<!-- code: ch01/05_vectors.cpp predict -->

| Tumhe karna hai | Likho |
|---|---|
| 5 zeros wala vector | `vector<int> a(5);` |
| values ke saath vector | `vector<int> a = {3, 1, 4};` |
| end mein jodna | `a.push_back(9);` |
| end se hatana | `a.pop_back();` |
| kitne elements hain | `a.size()` |
| pehla / aakhri element | `a[0]` / `a.back()` |
| har element pe jaana | `for (int x : a) { ... }` |

> **Yahan sab phaste hain: index out of range.** `a[a.size()]` end se ek step aage hai. C++ tumhe nahi rokega. Program kachra print kar sakta hai ya segmentation fault ke saath crash ho sakta hai. Aakhri sahi index hamesha `a.size() - 1` hota hai.

## Online judge ki tarah input padhna

> **Definition:** **Test case** ek problem ka ek poora input hai, uske expected output ke saath. Judge tumhara program bahut saare test cases pe chalata hai aur sab match hone pe hi sahi maanta hai. Achhe test cases mein sabse chhota aur sabse bada allowed input hota hai.

Bahut saari problems ek hi input mein kai test cases deti hain. Pehli line mein `T` hota hai, yaani kitne test cases hain, aur phir har test case aata hai.

```
3
4 9
-2 -7
5 5
```

Har test case ke liye yeh program do numbers mein se bada wala print karta hai:

<!-- code: ch01/06_test_cases.cpp predict -->

`for (int test = 1; test <= t; test++)` har test case ke liye body ek baar chalata hai.

> **Note:** jab input mein laakhon numbers hon, toh `main` ke shuru mein yeh do lines daal do, `cin` aur `cout` bahut fast ho jaate hain: `ios::sync_with_stdio(false);` aur `cin.tie(nullptr);`. Uske baad ek hi program mein `cin` ke saath `scanf` mat milao.

## Jab compiler shikayat kare

> **Definition:** **Compile error** woh galti hai jo compiler program chalne se pehle pakad leta hai, jaise `;` bhoolna. **Runtime error** program chalte waqt hota hai, jaise array ke bahar padhna, aur program crash ho jaata hai ya kachra print karta hai. Teesri kism, logic error, bina shikayat chalti hai par answer galat deti hai.

Yeh errors sabko dikhte hain, toh ghabrao mat. Website ka runner inhe tumhare liye translate karta hai. Yeh chaar sabse pehle milenge.

| Compiler kehta hai | Matlab | Fix |
|---|---|---|
| `expected ';' before ...` | Is line se pehle wali line mein semicolon nahi hai. | Pichhli line ke end mein `;` lagao. |
| `'x' was not declared in this scope` | Tumne aisa naam use kiya jo C++ ne dekha hi nahi, aksar typo ya `#include` bhool gaye. | Spelling check karo, variable declare karo, ya header jodo. |
| `no match for 'operator<<'` | Tumne aisi cheez `cout` ki jo C++ seedha print nahi kar sakta, jaise poora vector. | Loop laga ke print karo. |
| `Segmentation fault` / exit code 139 | Chalte waqt program ne aisi memory chhui jo uski nahi hai, aksar index out of range. | Har `a[i]` check karo: kya `i` 0 aur `size() - 1` ke beech hai? |

Sirf pehla error padho. Baad wale aksar pehle ki wajah se aate hain aur use theek karte hi gaayab ho jaate hain.

## Yeh kahan dikhta hai

Cart ka total ek loop hai jo sum jodta jaata hai. Step counter aaj ke steps `push_back` se list mein jodta hai. Login screen `if (password == saved)` check karti hai. Payments app `long long` use karta hai (ya paise ko `long long` mein rakhta hai), kyunki saare users ka paisa `int` ki limit tod deta hai.

## Pattern cards

> **Pattern:** values 10^9 tak aur tum unhe jod ya multiply kar rahe ho → `long long` use karo.

> **Pattern:** input T se shuru hota hai → T baar loop chalao: `for (int test = 1; test <= t; test++)`.

> **Pattern:** function ko caller ka variable badalna hai → reference se bhejo (`int& x`).

## Edge-case checklist

Koi bhi solution submit karne se pehle in inputs pe test karo:

- sabse chhota input (n = 1, ya n = 0 agar problem allow kare)
- negative numbers
- constraints ki sabse badi values (kahin overflow toh nahi?)
- saari values barabar

## Practice

Har solution khaali file se likho, hint dekhne se pehle. Website pe judge tumhara code hidden tests pe chalata hai aur pehla fail hone wala test dikhata hai. Hints teen level mein hain: ek ishaara, approach, phir code. Agla level tabhi kholo jab sach mein atak jao.

<!-- practice: ch01 -->
