# Chapter 11: Graphs

## Map pe sadkein

Map app cities aur unke beech ki sadkein jaanta hai. Woh bata sakta hai kahin pahunch sakte ho ya nahi, kis raaste mein sabse kam mod hain aur kaunsa sabse chhota hai. Iske peeche graph hai.

> **Definition:** **Graph** points ka set hai jo lines se jude hain. Points **vertices** hain aur lines **edges**. Sadkein, dosti aur web links graph hain.

## Graph ki kismein

<!-- flow: graph-kinds -->

> **Definition:** **Undirected** graph mein edge dono taraf chalta hai, jaise do-tarfa sadak. **Directed** graph mein har edge ki direction hai, jaise one-way sadak ya social app ka follow.

> **Definition:** **Weighted** graph mein har edge pe number hota hai, jaise lambai ya cost. **Unweighted** graph mein saare edges barabar gine jaate hain.

> **Definition:** Vertex ki **degree** usse chhute edges ki ginti hai. Directed graph mein **in-degree** andar aate edges ginta hai aur **out-degree** bahar jaate.

> **Definition:** **Path** ek vertex se doosre tak edges ki chain hai. **Cycle** woh path hai jo shuru wali jagah lautta hai. Graph **connected** tab hai jab har vertex har doosre tak pahunch sake.

Tree woh connected graph hai jisme cycle nahi. n vertices ho toh exactly n - 1 edges.

> **Definition:** Do vertices **adjacent** hain jab ek edge unhe jodti hai. u se v wali directed edge mein u, v ke adjacent hai.

> **Definition:** **Subgraph** bade graph ke kuch vertices aur kuch edges se bana graph hai.

> **Definition:** **Spanning tree** aisa subgraph hai jo har vertex rakhta hai aur tree hai. N vertices pe N - 1 edges aur koi cycle nahi. Sirf connected graph ka hota hai, aur ek graph ke kai ho sakte hain.

> **Definition:** **Graph** ko G = (V, E) likhte hain. V vertices ka non-empty set hai aur E edges ka set, har edge do vertices jodti hai.

> **Definition:** **Cyclic** graph mein kam se kam ek cycle hai. **Acyclic** mein koi nahi.

> **Definition:** **Inverse adjacency list** directed graph ke har vertex ke liye woh vertices rakhti hai jo use point karte hain. Isse in-degree jaldi milti hai.

## Graph kaise store karein

> **Definition:** **Adjacency matrix** n by n table hai jisme dabba [a][b] batata hai a aur b ke beech edge hai ya nahi. Ek edge check karna O(1) hai. Table ko O(n²) memory chahiye.

<!-- flow: graph-rep -->

<!-- anim: graphlab-rep -->

<!-- code: ch11/01_adjacency_matrix.cpp predict -->

> **Definition:** **Adjacency list** har vertex ke padosiyon ki list rakhti hai. m edges ke liye O(n + m) memory lagti hai. Zyaadatar asli graphs ise use karte hain.

<!-- code: ch11/02_adjacency_list.cpp predict -->

| | Adjacency matrix | Adjacency list |
|---|---|---|
| memory | O(n²) | O(n + m) |
| a se b edge hai? | O(1) | O(degree) |
| saare padosi | O(n) | O(degree) |
| kab achha | chhote ya bhare graphs | bade graphs, kam edges |

## Breadth-first search

> **Definition:** **Breadth-first search** (BFS) graph ko ghero mein dekhta hai: start, phir ek edge door ke saare vertices, phir do edge door. Yeh queue use karta hai. Unweighted graph mein shortest paths deta hai.

<!-- anim: graphlab-bfs -->

<!-- code: ch11/03_bfs.cpp predict -->

> **Yahan sab phaste hain: der se mark karna.** Vertex ko queue mein **jodte** waqt mark karo. Nikaalte waqt mark karoge toh woh queue mein kai baar ghus jaayega.

**Cost:** lists ke saath O(n + m), matrix ke saath O(n²).

## Depth-first search

> **Definition:** **Depth-first search** (DFS) ek raasta jitna ho sake utna chalta hai, phir wapas aake doosra try karta hai. Yeh recursion ya stack use karta hai. Groups, cycles aur ordering dhoondhne mein kaam aata hai.

<!-- anim: graphlab-dfs -->

<!-- code: ch11/04_dfs.cpp predict -->

> **Yahan sab phaste hain: seen array nahi.** Graphs mein cycles hote hain. Dekhe vertices mark kiye bina search kabhi nahi rukti.

## Shortest paths: Dijkstra

> **Definition:** **Dijkstra ka algorithm** ek start se har vertex tak sabse chhoti distance nikalta hai jab koi edge negative na ho. Woh baar baar sabse paas wala adhoora vertex poora karta hai. Priority queue ke saath O((n + m) log n).

Scroll karo aur distances ko ghatte dekho.


<!-- anim: graphlab-dijkstra -->

<!-- code: ch11/05_dijkstra.cpp predict -->

> **Yahan sab phaste hain: negative edges.** Dijkstra poori hui distance ko pakka maanta hai. Negative edge use galat kar sakta hai. Unke liye Bellman-Ford use karo.

## Minimum spanning tree

> **Definition:** **Spanning tree** saare vertices ko n - 1 edges se jodta hai, bina cycle. **Minimum spanning tree** (MST) woh hai jiska total weight sabse kam ho. Isse sasta cable, pipe ya sadak network banta hai.

### Prim ka algorithm

> **Definition:** **Prim ka algorithm** ek start vertex se ek tree ugata hai. Har step pe woh sabse sasta edge jodta hai jo tree ke bahar ke vertex tak jaata hai.

<!-- anim: graphlab-prim -->

<!-- code: ch11/06_prim.cpp predict -->

### Kruskal ka algorithm

> **Definition:** **Kruskal ka algorithm** edges ko sasti se mehngi tak leta hai aur har woh rakhta hai jo cycle na banaye. **Union-find** (boss array) batata hai do vertices pehle se jude hain ya nahi.

<!-- anim: graphlab-kruskal -->

<!-- code: ch11/07_kruskal.cpp predict -->

| | Prim | Kruskal |
|---|---|---|
| ugata hai | ek tree | kai chhote tree jo milte hain |
| chahiye | tree se bahar ka sabse sasta edge | weight se sorted edges |
| kab achha | bhare graphs | kam edges wale graphs |

## Saari jodiyan: Floyd-Warshall

> **Definition:** **Floyd-Warshall algorithm** har do vertices ke beech sabse chhoti distance nikalta hai. Har round mein ek aur vertex ko beech ka stop allow karta hai. O(n³) leta hai aur negative edges sambhalta hai, negative cycles nahi.

<!-- anim: graphlab-floyd -->

<!-- code: ch11/08_floyd_warshall.cpp predict -->

## Algorithm kaise chunein

| Sawaal | Use |
|---|---|
| pahunch sakta hoon? | DFS ya BFS |
| sabse kam edges | BFS |
| sabse chhoti distance, negative edge nahi | Dijkstra |
| saari jodiyon ki distance | Floyd-Warshall |
| sabko sabse saste mein jodna | Prim ya Kruskal |

<!-- extra -->
## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ke "Dost mandali" pe: jude hue groups gino.

1. Samjho: log vertices hain, dosti edges.
2. Examples: 5 log, dosti 1-2 aur 3-4, toh 3 groups.
3. Brute force: har jodi ke liye raasta check karo. Bahut slow.
4. Optimize: ek search poora group mark karti hai. Gino kitni baar shuru ki: O(n + m).
5. Test: koi edge nahi, ek vertex, sab jude.

<!-- /extra -->
## Yeh kahan dikhta hai

Maps, social networks, software packages install hone ka order, computer networks aur web search, sab graphs pe chalte hain.

<!-- extra -->
## Pattern cards

> **Pattern:** "connected", "groups", "islands" → har unseen vertex se DFS ya BFS.

> **Pattern:** barabar steps ke saath "sabse kam moves" → BFS.

> **Pattern:** lambaiyon ke saath "sabse chhota" → Dijkstra.

> **Pattern:** "sabko sabse kam cost mein jodo" → minimum spanning tree.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- bina edge wala vertex
- kai tukdon wala graph
- vertex se khud tak edge, ya ek edge do baar
- start aur target same
- cycles
- distances jinhe `long long` chahiye

<!-- /extra -->
<!-- extra -->
## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch11 -->

<!-- /extra -->