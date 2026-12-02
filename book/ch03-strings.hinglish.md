# Chapter 3: Strings

## Naam jo dono taraf se same padha jaaye

Ek card pe NITIN likho aur mirror ke saamne pakdo. Right se padho, phir bhi NITIN. Aise naamon ko palindrome kehte hain, aur palindrome check karna strings ki ek classic pehli problem hai.

> **Definition:** **String** characters ka ek sequence hai jo ek ke baad ek rakhe hote hain, letters ke array jaisa. Har character ki ek position hoti hai jise uska **index** kehte hain, 0 se shuru. Kitne characters hain, use string ki **length** kehte hain.

| index | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| letter | N | I | T | I | N |

`name[0]` N hai aur `name[4]` bhi N. Chapter 2 mein arrays ke baare mein jo seekha, sab yahan bhi chalta hai: kisi bhi letter pe ek step mein jump karo, sab pe loop chalao, dono ends se do ungliyan rakho.

## String characters ki line hai

> **Definition:** **Character** (C++ mein `char`) mein exactly ek symbol hota hai: letter, digit, space ya koi sign. Ise single quotes mein likhte hain: `'a'`, `'7'`, `'?'`. **String** mein bahut saare characters hote hain, double quotes mein: `"hello"`. Toh `'a'` ek character hai, jabki wahi letter double quotes mein ek string hai.

C++ tumhe `string` type deta hai (`#include <string>` jodo). Normal array ke ulat, string ko apni length pata hoti hai: `s.size()`.

<!-- code: ch03/01_basics.cpp predict -->

Aakhri letter `name[n - 1]` hai, `name[n]` nahi. 4 letters hain toh indexes 0 se 3 tak, isliye `name[4]` string ke bahar hai. Arrays wala off-by-one jaal yahan bhi hai.

| tumhe chahiye | likho |
|---|---|
| kitne characters | `s.size()` |
| ek character | `s[i]` |
| do strings jodna | `s + t` |
| end mein jodna | `s += c` ya `s += "text"` |
| same text hai? | `s == t` |
| dictionary order | `s < t` (`"apple" < "banana"`) |

> **Definition:** **Concatenation** matlab strings ko ek ke peeche ek jodna. `"Piya" + " Sharma"` se `"Piya Sharma"` banta hai. Order matter karta hai: ab aur cd jodne se abcd banta hai, cdab nahi.

> **Yahan sab phaste hain: do tarah ke quotes.** Double quotes se string banti hai: `"R"`. Single quotes se ek character: `'R'`. `'Riya'` single quotes mein likhna error hai, aur `s[0] == "R"` compile nahi hota, kyunki `s[0]` character hai aur `"R"` string.

<!-- flow: string-mem -->

## Characters numbers hain

> **Definition:** Kisi character ka **ASCII code** woh number hai jo computer us character ke liye store karta hai. Har character ka ek hota hai: `'A'` 65 hai, `'a'` 97, `'0'` 48, aur space 32. Letters order mein numbered hain, toh `'b' - 'a'` 1 deta hai.

Codes order mein chalte hain. Capital letters 65 (`'A'`) se 90 (`'Z'`) tak, chhote letters 97 (`'a'`) se 122 (`'z'`) tak, aur digits 48 (`'0'`) se 57 (`'9'`) tak.

<!-- anim: ds-chars -->

Kyunki characters numbers hain, unpe maths kar sakte ho:

<!-- code: ch03/02_chars_numbers.cpp predict -->

Is program ki do tricks baar baar kaam aayengi:

- `c - 'a'` chhote letter ko alphabet mein uski jagah bana deta hai: `'a'` → 0, `'b'` → 1, ... `'z'` → 25. Thodi der mein ise array index ki tarah use karoge.
- `c - 'a' + 'A'` chhote letter ko capital bana deta hai. `'a'` aur `'A'` ke beech har letter ke liye 32 ka gap hai, isliye yeh 26 ke 26 pe chalta hai.

Isi idea se digit character uski value banta hai: `'7' - '0'` 7 hai.

## Strings padhna

> **Definition:** **Whitespace** woh characters hain jo dikhte nahi: space, tab aur newline (Enter key). String mein yeh bhi characters gine jaate hain. `cin >> word` whitespace pe padhna rok deta hai.

`cin >> s` ek word padhta hai. Shuru ka whitespace skip karta hai aur agle whitespace pe ruk jaata hai, isliye input `Riya Sharma` ho toh `s` mein sirf `Riya` aata hai. Poori line, spaces ke saath, padhni ho toh `getline(cin, s)` use karo.

> **Yahan sab phaste hain: cin ke baad getline.** `cin >> n;` ke baad jo Enter dabaya tha woh input mein abhi bhi pada hai. Uske turant baad `getline` wahi khaali bacha hua hissa padh leta hai aur `""` deta hai. Dono ke beech `cin.ignore();` lagao taaki woh bacha hua Enter phenk diya jaaye.

## Palindrome: dono ends se do ungliyan

> **Definition:** **Palindrome** woh string hai jo aage se aur peeche se same padhi jaaye, jaise `madam`, `racecar` ya `nitin`. Index mein: har i ke liye `s[i] == s[n - 1 - i]`. Check karne ke liye dono ends compare karo aur andar ki taraf badho.

Ek ungli pehle letter pe rakho aur ek aakhri pe. Alag hain toh palindrome nahi, ruk jao. Match karte hain toh dono ungliyan ek step andar le aao. Ungliyan mil gayi toh har jodi match ho chuki hai.

> **Definition:** **Two-pointer** technique mein same data pe do indexes rakhte hain, aksar ek har end pe, aur unhe ek doosre ki taraf le jaate hain. Yahan "pointer" matlab bas `i` ya `j` jaisa int index, C++ ka pointer nahi. Is tarah palindrome check karna ek pass mein ho jaata hai.

<!-- anim: ds-palindrome -->

<!-- code: ch03/03_palindrome.cpp predict -->

### Dry run

`is_palindrome("racecar")`:

| step | i | j | s[i] | s[j] | match? |
|---|---|---|---|---|---|
| 1 | 0 | 6 | r | r | haan |
| 2 | 1 | 5 | a | a | haan |
| 3 | 2 | 4 | c | c | haan |
| 4 | 3 | 3 | | | i < j false: ruko, true return |

Beech wala letter `e` kabhi compare nahi hota, aur zaroorat bhi nahi: woh khud apna mirror hai.

**Cost:** lagbhag n / 2 comparisons, toh O(n) time. Do ungliyan bas do ints hain, isliye extra space O(1).

## 26 dabbon se letters ginna

"listen" aur "silent" bilkul same letters use karte hain.

> **Definition:** Do words **anagram** hain agar ek, doosre ke saare letters ko jamaa ke bana ho, har letter utni hi baar use karke. `listen` aur `silent` anagram hain. `aab` aur `abb` nahi: dono a aur b use karte hain, par utni hi baar nahi.

Check karne ke liye order se matlab nahi, sirf yeh ki har letter kitni baar aaya.

> **Definition:** Kisi letter ki **frequency** matlab woh kitni baar aaya. Jo array har letter ki frequency rakhta hai use **frequency array** (ya count array) kehte hain. Chhote letters ke liye sirf 26 dabbe chahiye: dabba `c - 'a'` letter `c` ginta hai.

Toh 26 counters rakho, har letter ka ek, ek normal array mein: `int count[26]`. Letter `c` ka counter `count[c - 'a']` hai. Pehle word ke liye upar gino, doosre ke liye neeche. Har counter 0 pe khatam ho toh letters balance ho gaye.

<!-- anim: ds-letters -->

<!-- code: ch03/04_anagram.cpp predict -->

**Cost:** words pe ek pass aur 26 checks, toh O(n) time. Extra space 26 ints hai chahe words mein 6 letters hon ya 6 lakh, isliye O(1).

"26 counters ka array" string problems ki sabse kaam ki tricks mein se hai: letters ginna, pehla letter dhoondna jo repeat nahi hota, check karna ki ek word doosre se ban sakta hai ya nahi.

## Repeats ko chhota karna

Dost ne "hiiiiii" text kiya. Short mein yeh h1i6 hai: har letter, phir woh lagaataar kitni baar aaya.

> **Definition:** **Run** ek hi character ka lagaataar repeat hone wala block hai, jaise `aaabcc` mein `aaa`. **Run-length encoding** har run ko character aur run ki length se likhta hai, toh `aaabcc` ban jaata hai `a3b1c2`. Jagah tabhi bachti hai jab runs lambe hon.

<!-- code: ch03/05_compress.cpp predict -->

Do loops hain, ek ke andar ek, toh tum O(n²) soch sakte ho. Par `i` ko dekho. Andar wala loop `i` ko aage badhata hai, aur koi use kabhi peeche nahi le jaata. Poore run mein `i` 0 se n tak ek hi baar jaata hai, toh total kaam O(n) hai.

> **Yahan sab phaste hain:** loops mat gino, yeh gino ki index kitna chala. Do nested loops jo ek hi index share karte hain aur woh sirf aage badhta hai, total O(n) hote hain.

## Text mein word dhoondhna

Ctrl+F page ke andar word dhoondhta hai.

> **Definition:** **Substring** string ka woh hissa hai jiske characters ek doosre ke bagal mein hon. `cat`, `the cat sat` ka substring hai. `cst` nahi, kyunki woh letters bagal bagal nahi hain. Substring kahan aata hai yeh dhoondhne ko **string matching** kehte hain.

Sabse simple tareeka: har woh jagah try karo jahan word shuru ho sakta hai, aur letter by letter compare karo.

<!-- code: ch03/06_find_word.cpp predict -->

Bahar wala loop n tak jagah try karta hai, aur andar wala har jagah m letters tak compare karta hai. Worst case mein yeh O(n × m) hai. Normal text mein andar wala loop aksar ek do letter ke baad ruk jaata hai, isliye yeh usse kaafi tez chalta hai.

> **Aage chal ke:** `text.find(word)` yeh tumhare liye karta hai. Index return karta hai, ya `string::npos` jab word nahi hai.

## `s = s + c` mein chhupi copy

Yeh do lines same dikhti hain, par hain nahi:

```cpp
result = result + c;   // builds a brand-new string, then copies it into result
result += c;           // adds c at the end of result
```

`result + c` har baar ek poori nayi string banata hai. Agar `result` mein pehle se 50,000 letters hain, toh ek letter jodne ke liye saare 50,000 copy hote hain. n letters ke loop mein yeh copies milke O(n²) ho jaati hain. `result += c` bina copy kiye end mein jodta hai, isliye wahi loop O(n) rehta hai. Loop ke andar string banao toh `+=` use karo.

## Nayi problem pe kaise attack karein

Chapter 2 ka paanch step wala tareeka, practice set ki "Same letters?" pe: kya do words anagram hain?

1. Samjho: kya pehle word ke letters jamaa ke doosra word ban sakta hai, har letter use karke?
2. Examples: `listen silent` se YES. `aab abb` se NO: same length aur same letters ka set, par ginti alag.
3. Brute force: pehle word ki har arrangement try karo. 10 letters ke liye yeh 3,628,800 hain (10!). Bahut slow.
4. Optimize: order matter nahi karta, sirf ginti. Har letter `int count[26]` se gino: O(n).
5. Test: alag lengths, ek ek letter, ek letter jo ek word mein do baar aur doosre mein ek baar aata hai.

## Yeh kahan dikhta hai

Phone ka autocorrect tumhara type kiya hua word dictionary ke words se letter by letter milata hai aur sabse paas wala suggest karta hai. Browser ka Ctrl+F is chapter wala word search hai. Chat apps repeat hone wala data compress ki tarah chhota karte hain, aur password checker tumhara password character by character scan karta hai ki usme capital letter, digit aur symbol hai ya nahi.

## Pattern cards

> **Pattern:** dono ends se kuch check karna (palindrome, reverse) → do ungliyan, i left se aur j right se, O(n).

> **Pattern:** "same letters", "kitni baar", "pehla jo repeat nahi hota" → `int count[26]` aur index `c - 'a'`, O(n).

> **Pattern:** ek hi character ke runs → andar ka loop jo wahi index aage badhaye. Phir bhi O(n).

> **Pattern:** loop mein answer string banana → `result += c`, kabhi `result = result + c` nahi.

## Edge-case checklist

- length 1 ki string, aur khaali string `""` agar allowed ho
- even length (`abba`) aur odd length (`madam`)
- har letter same (`aaaa`)
- chhote ki jagah capital letters (kya `c - 'a'` negative ho jaata hai?)
- input mein spaces (`cin >>` pehle space pe ruk jaata hai)
- ginti print karte waqt 10 ya zyaada (do digits, ek nahi)

## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch03 -->
