# Chapter 6: Linked lists

## Playlist jise pata hai aage kya hai

Tumhara music app ek gaana bajata hai, aur khatam hone pe use pata hota hai agla kaunsa hai. Beech mein gaana jodo toh baaki nahi hilte: usse pehle wala gaana ab naye wale ki taraf le jaata hai. Linked list data aise hi rakhti hai.

> **Definition:** **Linked list** dabbon ki ek chain hai jisme har dabba ek value rakhta hai aur batata hai agla dabba kahan hai. Dabbe memory mein kahin bhi ho sakte hain, aur tum pehle se shuru karke ek ek karke un tak pahunchte ho.

## Seedha array kyun nahi?

Array apni values ek ke bagal ek rakhta hai. Aage insert karne ke liye har value ko ek jagah right khiskana padta hai, aur size banate waqt hi fix ho jaata hai.

Linked list har dabba memory mein kahin bhi rakh sakti hai. Insert mein arrows badalte hain, aur list ek ek dabba badhti hai.

## Address aur pointer

> **Definition:** Har variable memory mein kahin rehta hai. Us jagah ka ek number hota hai jise **address** kehte hain. Variable ke naam se pehle `&` likhne se uska address milta hai.

> **Definition:** **Pointer** woh variable hai jo address store karta hai. `Node* p` matlab "p ek Node ka address rakhta hai". `*p` likhne se us address pe rakhi value milti hai.

> **Definition:** **nullptr** us pointer ki value hai jo kisi cheez ko point nahi karta. Yeh linked list ka end batata hai. Ise follow karne se program crash hota hai, toh pehle check karo.

Kagaz pe likha ghar ka address socho. Kagaz ghar nahi hai. Woh batata hai kahan jaana hai. Kagaz copy karo toh ek ghar ke do note ho jaate hain.

## Ek node

> **Definition:** **Struct** tumhara apna type hai jo kai variables ko ek naam ke neeche jodta hai. Andar ke har variable ko member kehte hain. Us tak `.` se pahunchte ho, ya pointer ho toh `->` se.

> **Definition:** **Node** linked list ka ek dabba hai: ek value, aur `next` naam ka pointer jo agle node tak jaata hai. Is tarah jude nodes chain banate hain, aur aakhri node ka `next` `nullptr` hota hai.

> **Definition:** **Heap** woh memory hai jo program chalte waqt maangta hai. `new` wahan variable banata hai aur uska address deta hai. Woh memory tab tak tumhari hai jab tak `delete` se wapas na karo.

> **Definition:** **Head** pehle node ka pointer hai. Head kho diya toh poori list kho di. Pehla node badle toh head bhi badalna padta hai.

Node ke do hisse hote hain. **data** value rakhta hai (code mein iska naam `value` ya `song` hai). **next** agle node ka address rakhta hai. Picture ke addresses bas example hain: asli wale lambe hote hain.

<!-- flow: node-parts -->

`p->value` matlab "us node pe jao jise p point karta hai, aur uski value lo". Aakhri node ka `next` `nullptr` hota hai.

<!-- code: ch06/01_playlist.cpp predict -->

> **Yahan sab phaste hain: pointer hilana.** `curr = curr->next;` list ko nahi badalta. Bas `curr` ko agle dabbe pe le jaata hai. Yeh line bhool gaye toh loop kabhi khatam nahi hoga.

## List pe chalna

> **Definition:** List ko **traverse** karna matlab uske nodes ko ek ek karke dekhna, head se `nullptr` tak. n nodes ke liye O(n) time lagta hai. Ginna aur dhoondhna dono traversal hain.

<!-- flow: list-search -->

<!-- anim: ds-list-search -->

Array seedha `a[500]` pe kood sakta hai. Linked list nahi: 500th node tak pahunchne ke liye pehle ke 499 paar karne padte hain.

<!-- code: ch06/02_length_search.cpp predict -->

### Dry run

List 10, 20, 30 pe `contains(head, 20)`:

| step | curr mein | 20 ke barabar? | kya hota hai |
|---|---|---|---|
| 1 | 10 | nahi | aage badho |
| 2 | 20 | haan | true lautao |

**Cost:** dono walk har node dekh sakte hain: O(n).

## Insert karna

Khud try karo. Aage ya beech mein node jodo, aur dekho kaunse arrows badalte hain.

<!-- flow: list-kinds -->

<!-- anim: ds-list -->

<!-- code: ch06/03_insert.cpp predict -->

> **Yahan sab phaste hain: do lines ka order.** Pehle `fresh->next` purana arrow leta hai, phir `spot->next` `fresh` ko point karta hai. Ulta kiya toh baaki list kho jaayegi, kyunki kisi ko yaad nahi woh kahan thi.

**Cost:** node pehle se haath mein ho toh O(1). Us node ko dhoondhne mein O(n).

### Linked list: shuru mein insert

> **Definition:** List ke **shuru mein insertion** naya node banata hai jo purane head ko point kare. Naya node head ban jaata hai. Chalne ki zaroorat nahi.

<!-- code: ch06/10_insert_begin.cpp predict -->

**Cost:** O(1).

### Linked list: end mein insert

> **Definition:** List ke **end mein insertion** aakhri node ke baad node jodta hai. Aakhri node dhoondhne ke liye head se chalna padta hai. Naya node nullptr ko point karta hai.

<!-- code: ch06/11_insert_end.cpp predict -->

**Cost:** walk ke liye O(n).

### Linked list: kisi bhi position pe insert

> **Definition:** **Position pe insertion** naya node aise rakhta hai ki uska number pos ho, 0 se ginke. Us jagah se pehle wale node pe rukte ho, phir do arrows badalte ho. Yeh code pos 0 se list ki length tak maanta hai.

<!-- code: ch06/12_insert_position.cpp predict -->

**Cost:** walk ke liye O(pos), worst case O(n).

## Delete karna

> **Definition:** `delete` node ki memory wapas karta hai. Jis node tak ab pahunch nahi sakte aur kabhi delete nahi kiya, woh **memory leak** hai. Lambe chalne wale programs mein leaks jama hote jaate hain aur memory waste hoti hai.

> **Definition:** **Dangling pointer** abhi bhi delete hue node ka address rakhta hai. Use follow karna bug hai. `delete` ke baad ise `nullptr` kar do ya use karna band karo.

<!-- code: ch06/04_delete.cpp predict -->

Do cases: pehle node ke pehle kuch nahi, toh head aage badhta hai. Baaki har node ko usse pehle wala node hatata hai.

> **Yahan sab phaste hain: khali list.** `head` `nullptr` ho toh `head->value` crash karta hai. Pehle `nullptr` check karo.

### Linked list: shuru se delete

> **Definition:** List ke **shuru se deletion** pehla node hatata hai. head doosre node pe jaata hai, phir purana node free hota hai. Chalne ki zaroorat nahi.

<!-- code: ch06/13_delete_begin.cpp predict -->

**Cost:** O(1).

### Linked list: end se delete

> **Definition:** List ke **end se deletion** aakhri node hatata hai. Doosre aakhri node tak chalte ho, kyunki uska arrow nullptr banana hai. Ek node wali list khali ho jaati hai.

<!-- code: ch06/14_delete_end.cpp predict -->

**Cost:** walk ke liye O(n).

### Linked list: kisi bhi position se delete

> **Definition:** **Position se deletion** number pos wala node hatata hai, 0 se ginke. Usse pehle wale node ko uske paar point karte hain, phir hataya node free hota hai. Yeh code maujood position maanta hai.

<!-- code: ch06/15_delete_position.cpp predict -->

**Cost:** walk ke liye O(pos), worst case O(n).

<!-- extra -->
## List ko ulta karna

Har arrow ko palat do. Scroll karo aur arrows ko ek ek karke palatte dekho.

<!-- anim: reverse-list -->

<!-- code: ch06/05_reverse.cpp predict -->

**Cost:** ek walk, O(n) time, aur sirf teen pointers ki extra memory, O(1).

<!-- /extra -->
## Next aur previous

> **Definition:** **Doubly linked list** mein har node ke do pointers hote hain, `next` aur `prev`, toh dono taraf chal sakte ho. Keemat hai har node mein ek extra pointer, aur har badlaav pe do links theek karna.

<!-- flow: doubly-list -->

<!-- anim: ds-list-double -->

"Previous song" button ko `prev` chahiye. Keemat hai har node mein ek aur pointer, aur har insert aur delete pe zyaada arrows theek karna.

<!-- code: ch06/07_doubly.cpp predict -->

> **Yahan sab phaste hain: sirf ek side update karna.** Delete mein `next` aur `prev` dono theek karne padte hain. Pehle aur aakhri node ki ek side `nullptr` hoti hai, toh `prev->next` ya `next->prev` use karne se pehle check karo.

### Doubly list: shuru mein insert

> **Definition:** Doubly linked list ke **shuru mein insertion** head se pehle node jodta hai. Do arrows jodte hain: uska next aur purane pehle node ka prev. Naya node head ban jaata hai.

<!-- code: ch06/16_doubly_insert_begin.cpp predict -->

**Cost:** O(1).

### Doubly list: end mein insert

> **Definition:** Doubly linked list ke **end mein insertion** aakhri node ke baad node jodta hai. Naya node purane aakhri node ko peeche point karta hai. Use dhoondhne ke liye head se chalte ho.

<!-- code: ch06/17_doubly_insert_end.cpp predict -->

**Cost:** walk ke liye O(n).

### Doubly list: kisi bhi position pe insert

> **Definition:** Doubly linked list mein **position pe insertion** node ko do padosiyon ke beech rakhta hai. Chaar arrows set hote hain: do naye node mein aur ek har padosi mein. Yeh code pos 1 ya zyada maanta hai.

<!-- code: ch06/18_doubly_insert_position.cpp predict -->

**Cost:** walk ke liye O(pos).

### Doubly list: shuru se delete

> **Definition:** Doubly linked list ke **shuru se deletion** head hatata hai. Doosre node ka prev nullptr ho jaata hai. Khali list se delete karna **underflow** kehlata hai.

<!-- code: ch06/19_doubly_delete_begin.cpp predict -->

**Cost:** O(1).

### Doubly list: end se delete

> **Definition:** Doubly linked list ke **end se deletion** aakhri node hatata hai. Uska prev seedha naye aakhri node tak le jaata hai, toh walk ke liye ek hi pointer chahiye.

<!-- code: ch06/20_doubly_delete_end.cpp predict -->

**Cost:** walk ke liye O(n).

### Doubly list: kisi bhi position se delete

> **Definition:** Doubly linked list mein **position se deletion** node ke dono padosiyon ko aapas mein jodta hai. Seedha usi node tak chal sakte ho, kyunki use pichhla pata hai. Yeh code pos 1 ya zyada maanta hai.

<!-- code: ch06/21_doubly_delete_position.cpp predict -->

**Cost:** walk ke liye O(pos).

## Circular linked list

> **Definition:** **Circular linked list** mein aakhri node wapas pehle ko point karta hai, toh chalte hue `nullptr` kabhi nahi aata. Yeh dohrane wali cheezon ke liye achha hai, jaise players ki baari. Kab rukna hai tum tay karte ho.

<!-- flow: circular-list -->

<!-- anim: ds-list-circular -->

<!-- code: ch06/08_circular.cpp predict -->

> **Yahan sab phaste hain: kabhi na rukne wala loop.** Gole pe `while (curr != nullptr)` kabhi nahi rukta. Baariyan gino, ya head pe wapas aate hi ruk jao.

### Circular list: shuru mein insert

> **Definition:** Circular list ke **shuru mein insertion** head se pehle node jodta hai. Aakhri node bhi badalna padta hai, kyunki use naye head ko point karna hai. Use dhoondhne mein poora chakkar lagta hai.

<!-- code: ch06/22_circular_insert_begin.cpp predict -->

**Cost:** O(n).

### Circular list: end mein insert

> **Definition:** Circular list ke **end mein insertion** node ko aakhri node aur head ke beech jodta hai. Steps shuru wale insertion jaise hain, par head wahi rehta hai.

<!-- code: ch06/23_circular_insert_end.cpp predict -->

**Cost:** O(n).

### Circular list: kisi bhi position pe insert

> **Definition:** Circular list mein **position pe insertion** singly linked list jaisa hi hai. Circle apne aap band rehta hai. Yeh code pos 1 ya zyada maanta hai.

<!-- code: ch06/24_circular_insert_position.cpp predict -->

**Cost:** walk ke liye O(pos).

### Circular list: shuru se delete

> **Definition:** Circular list ke **shuru se deletion** head hatata hai. Aakhri node ko doosre node pe point karte hain, jo head banta hai. Ek node wali list khali ho jaati hai.

<!-- code: ch06/25_circular_delete_begin.cpp predict -->

**Cost:** O(n).

### Circular list: end se delete

> **Definition:** Circular list ke **end se deletion** head se pehle wala node hatata hai. Doosre aakhri node pe rukke use wapas head pe point karte ho.

<!-- code: ch06/26_circular_delete_end.cpp predict -->

**Cost:** O(n).

### Circular list: kisi bhi position se delete

> **Definition:** Circular list mein **position se deletion** pehle wale node ko uske paar point karta hai. Circle band rehta hai. Yeh code pos 1 ya zyada aur length se kam maanta hai.

<!-- code: ch06/27_circular_delete_position.cpp predict -->

**Cost:** walk ke liye O(pos).

### Circular doubly linked list

> **Definition:** **Circular doubly linked list** dono taraf se band hoti hai. Aakhri node ka next pehla node hai, aur pehle node ka prev aakhri. Isliye head ek step mein aakhri node tak pahunchta hai.

<!-- code: ch06/28_circular_doubly.cpp predict -->

**Cost:** end mein insert O(1).

### Circular list: fayde aur nuksaan

| Fayde | Nuksaan |
|---|---|
| kisi bhi node se har node tak pahunch sakte ho | likhna aur debug karna mushkil |
| end mein nullptr check nahi | galat loop kabhi nahi rukta |
| baari baari wale kaam ke liye sahi, jaise game ke players | circular doubly list mein har node ke do pointers |
| tail pointer ho toh dono ends pe insert O(1) | chakkar kahan khatam hai, dhyaan se check karna padta hai |

## List ka use: polynomials jodna

> **Definition:** **Polynomial** terms ka jod hai, jaise 5x^2 + 4x + 2. Har term mein ek **coefficient** (5) aur ek **power** (2) hoti hai. Linked list har term ke liye ek node rakh sakti hai.

Bahut si powers gayab ho sakti hain: x^100 + 1 mein sirf do terms hain. List sirf maujood terms rakhti hai, jabki array ko 101 dabbe chahiye hote.

<!-- flow: poly-list -->

<!-- anim: ds-poly -->

<!-- code: ch06/09_polynomial.cpp predict -->

**Cost:** dono lists pe ek walk, O(n + m).

<!-- extra -->
## Array ya linked list?

| Kaam | Array | Linked list |
|---|---|---|
| item number i padhna | O(1) | O(n) |
| value dhoondhna | O(n) | O(n) |
| aage insert karna | O(n) | O(1) |
| node delete karna jiske pehle wala pointer haath mein ho | O(n) | O(1) |
| har item ki extra memory | kuch nahi | ek pointer |

## C++ mein pehle se hai

Asli programs mein apni list kam hi likhte ho. `<list>` mein doubly linked list hai.

<!-- code: ch06/06_std_list.cpp predict -->

> **STL way:** `push_front`, `push_back` aur `remove` pointer ka kaam khud karte hain, aur `list` apne nodes khud delete karti hai.

<!-- /extra -->
<!-- extra -->
## Quick quiz

1. Linked list kab overflow hoti hai?
2. Kaunsi list dono taraf chalne deti hai?
3. Circular list ka aakhri node kise point karta hai?

**Answers:** (1) jab naye node ke liye free memory na ho, (2) doubly linked list, (3) pehle node ko.

<!-- /extra -->
<!-- extra -->
## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ke "Beech wala coach" pe: list ki beech wali value print karo.

1. Samjho: list milti hai, aur aadhe raaste wali value chahiye.
2. Examples: `1 2 3 4 5` se 3. `1 2 3 4` se 3, dono beech walon mein se doosri.
3. Brute force: nodes gino, phir aadhe tak chalo. Do walk.
4. Optimize: ek pointer 1 step, doosra 2 step. Tez wala khatam ho toh dheema wala beech mein. Ek walk.
5. Test: ek node, do nodes, odd length aur even length.

<!-- /extra -->
## Yeh kahan dikhta hai

Music player ki aage peeche wali history, editor ke undo steps aur operating system ke andar free memory blocks ki list, sab linked list se rakhe ja sakte hain. Agle chapter ke stacks aur queues bhi inse ban sakte hain.

<!-- extra -->
## Pattern cards

> **Pattern:** "list ka beech", "loop hai kya?" → do pointers, ek dheema aur ek tez.

> **Pattern:** "ulta", "palto" → teen pointers: prev, curr, after.

> **Pattern:** pehla node badal sakta hai → naya head lautao, ya aage ek dummy node rakho.

> **Pattern:** `a[i]` baar baar chahiye → array use karo, linked list nahi.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- khali list (`head` `nullptr` hai)
- ek node, aur do nodes
- target pehla node ho, ya aakhri node
- ek hi value lagataar kai baar
- `curr->next` sirf `curr` check karne ke baad padho
- `delete` ke baad pointer ka use nahi

<!-- /extra -->
<!-- extra -->
## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch06 -->

<!-- /extra -->