# Chapter 14: STL cheat sheet

## Toolbox jo tumhare paas pehle se hai

Badhai har kaam ke liye naya hathoda nahi banata. C++ ke saath bhi bane banaye, test kiye hue tools aate hain. Yeh chapter sabse zyaada kaam wale tools ek jagah rakhta hai.

> **Definition:** **STL** (Standard Template Library) C++ ka bana banaya hissa hai jo data store aur process karta hai. Isme containers, algorithms aur iterators milte hain. Ise use karne se time bachta hai aur bugs kam hote hain.

> **Definition:** **Container** woh object hai jo bahut saari values rakhta hai, jaise vector, set ya map. Har kism alag kaam mein achhi hai. Sahi chunna aksar tay karta hai program kitna tez chalega.

> **Definition:** **Iterator** container ke andar ek position batata hai. `begin()` pehli value aur `end()` aakhri ke theek baad ki jagah. Bahut se algorithms do iterators lete hain.

> **Definition:** STL **algorithm** bana banaya function hai jo values ki range pe kaam karta hai, jaise `sort` ya `count`. Tum batate ho kahan se kahan tak. Loop likhne se bachata hai.

## Kaunsa tool?

<!-- widget: stl-finder -->

## vector

> **Definition:** **Vector** woh array hai jo badh aur ghat sakta hai. Values saath saath hoti hain, toh dabba i O(1) mein milta hai. End mein jodna tez hai, beech mein jodne pe values khisakti hain.

<!-- code: ch14/01_vector.cpp predict -->

| Call | Kya karta hai | Cost |
|---|---|---|
| `v.push_back(x)` | end mein jodo | average O(1) |
| `v.pop_back()` | aakhri hatao | O(1) |
| `v[i]` | dabba i padho ya badlo | O(1) |
| `v.insert(v.begin() + i, x)` | beech mein jodo | O(n) |
| `v.erase(v.begin() + i)` | beech se hatao | O(n) |
| `v.size()` | values ki ginti | O(1) |

> **Yahan sab phaste hain: end ke paar padhna.** `v[v.size()]` hota hi nahi. Aakhri value `v.back()` hai, aur khali vector pe use bulana bug hai.

## pair

> **Definition:** **Pair** do values ko ek banata hai, `first` aur `second`. Dono alag types ke ho sakte hain. Pairs `first` se compare hote hain, aur first barabar ho toh `second` se.

<!-- code: ch14/02_pair_sort.cpp predict -->

> **Definition:** **Comparator** woh function hai jo batata hai ek value doosri se pehle aaye ya nahi. Ise `sort` ko teesre argument ki tarah do. Do barabar values pe ise false dena chahiye.

## Bane banaye algorithms

<!-- code: ch14/03_algorithms.cpp predict -->

| Algorithm | Kya karta hai | Cost | Sorted data chahiye |
|---|---|---|---|
| `sort` | order mein lagao | O(n log n) | nahi |
| `reverse` | ulta karo | O(n) | nahi |
| `max_element`, `min_element` | sabse bada ya chhota | O(n) | nahi |
| `accumulate` | jodo | O(n) | nahi |
| `count` | value gino | O(n) | nahi |
| `find` | ek ek karke dhoondho | O(n) | nahi |
| `binary_search` | hai kya? | O(log n) | haan |
| `lower_bound` | pehli value jo chhoti nahi | O(log n) | haan |
| `next_permutation` | agli arrangement | O(n) | nahi |

## set aur map

> **Definition:** **Set** alag values sorted order mein rakhta hai aur repeats chhod deta hai. **Map** har key ki value rakhta hai, key se sorted. Dono balanced trees hain, insert, find aur erase O(log n).

<!-- code: ch14/04_set_map.cpp predict -->

| Zaroorat | Sorted | Hashed (tez, order nahi) |
|---|---|---|
| unique values | `set` | `unordered_set` |
| key se value | `map` | `unordered_map` |
| har operation ka cost | O(log n) | average O(1) |

> **Definition:** **Multiset** woh set hai jo repeat values rakhta hai. **Multimap** ek key ki kai values allow karta hai. Copies matter karein toh inhe use karo.

## stack, queue, deque aur priority_queue

<!-- code: ch14/05_stack_queue.cpp predict -->

| Container | Jodo | Hatao | Dekho | Nikalne ka order |
|---|---|---|---|---|
| `stack` | `push` | `pop` | `top` | naya pehle |
| `queue` | `push` | `pop` | `front` | purana pehle |
| `deque` | `push_front`, `push_back` | `pop_front`, `pop_back` | `front`, `back` | dono ends |
| `priority_queue` | `push` | `pop` | `top` | bada pehle |

## Headers

| Header | Kya deta hai |
|---|---|
| `<vector>`, `<string>`, `<utility>` | vector, string, pair |
| `<algorithm>`, `<numeric>` | sort wagairah, accumulate |
| `<set>`, `<map>` | set, map |
| `<unordered_set>`, `<unordered_map>` | hashed versions |
| `<stack>`, `<queue>`, `<deque>` | stack, queue, priority_queue, deque |

## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ke "Agla available size" pe.

1. Samjho: ek hi list pe bahut sawaal.
2. Examples: `8 2 6 4` mein 3 ka answer 4.
3. Brute force: har sawaal pe har value check karo. O(n × q).
4. Optimize: ek baar sort, phir har sawaal pe `lower_bound`. O((n + q) log n).
5. Test: sabse chhote se chhota, sabse bade se bada, repeat values.

## Yeh kahan dikhta hai

Lagbhag har C++ program STL use karta hai: games scores map mein rakhte hain, editors undo steps stack mein, aur servers intezaar karti requests queue mein.

## Pattern cards

> **Pattern:** end pe badhta hai aur position se padhte ho → `vector`.

> **Pattern:** unique aur order mein → `set`.

> **Pattern:** naam se dhoondhna → `map` ya `unordered_map`.

> **Pattern:** baar baar sabse bada → `priority_queue`.

## Edge-case checklist

- khali container pe `top`, `front` ya `back`
- `end()` koi value nahi hai
- `map[key]` gayab key bana deta hai
- usi container pe loop karte hue erase
- `binary_search` se pehle sorted data
- barabar values pe true dene wala comparator

## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch14 -->
