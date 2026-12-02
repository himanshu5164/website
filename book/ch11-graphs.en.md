# Chapter 11: Graphs

## Roads on a map

A map app knows cities and the roads between them. It can tell whether you can reach a place, which way has the fewest turns and which route is shortest. Behind it is a graph.

> **Definition:** A **graph** is a set of points joined by lines. The points are **vertices** and the lines are **edges**. Roads, friendships and web links are graphs.

## Kinds of graph

<!-- flow: graph-kinds -->

> **Definition:** In an **undirected** graph an edge works both ways, like a two-way road. In a **directed** graph each edge has a direction, like a one-way street or a follow on a social app.

> **Definition:** In a **weighted** graph each edge carries a number, such as a length or a cost. In an **unweighted** graph all edges count the same.

> **Definition:** The **degree** of a vertex is the number of edges touching it. In a directed graph the **in-degree** counts edges coming in and the **out-degree** edges going out.

> **Definition:** A **path** is a chain of edges from one vertex to another. A **cycle** is a path that returns to where it started. A graph is **connected** when every vertex can reach every other.

A tree is a connected graph with no cycle. With n vertices it has exactly n - 1 edges.

> **Definition:** Two vertices are **adjacent** when an edge joins them. In a directed edge from u to v, u is adjacent to v.

> **Definition:** A **subgraph** is a graph made from some of the vertices and some of the edges of a bigger graph.

> **Definition:** A **spanning tree** is a subgraph that keeps every vertex and is a tree. With N vertices it has N - 1 edges and no cycle. Only a connected graph has one, and a graph may have several.

> **Definition:** A **graph** is written G = (V, E). V is a non-empty set of vertices and E is a set of edges, each joining a pair of vertices.

> **Definition:** A **cyclic** graph has at least one cycle. An **acyclic** graph has none.

> **Definition:** An **inverse adjacency list** stores, for each vertex of a directed graph, the vertices that point to it. It makes the in-degree quick to find.

## Representing a graph

> **Definition:** An **adjacency matrix** is an n by n table where box [a][b] says whether an edge joins a and b. Checking one edge takes O(1). The table needs O(n²) memory.

<!-- flow: graph-rep -->

<!-- anim: graphlab-rep -->

<!-- code: ch11/01_adjacency_matrix.cpp predict -->

> **Definition:** An **adjacency list** keeps, for every vertex, a list of its neighbours. It needs O(n + m) memory for m edges. Most real graphs use it.

<!-- code: ch11/02_adjacency_list.cpp predict -->

| | Adjacency matrix | Adjacency list |
|---|---|---|
| memory | O(n²) | O(n + m) |
| is there an edge a to b? | O(1) | O(degree) |
| list all neighbours | O(n) | O(degree) |
| good for | small or crowded graphs | large graphs with few edges |

## Breadth-first search

> **Definition:** **Breadth-first search** (BFS) visits a graph in rings: the start, then all vertices one edge away, then two edges away. It uses a queue. In an unweighted graph it finds shortest paths.

<!-- anim: graphlab-bfs -->

<!-- code: ch11/03_bfs.cpp predict -->

> **Most learners get stuck here: marking too late.** Mark a vertex when you **add** it to the queue. Marking it when you take it out lets it enter the queue many times.

**Cost:** O(n + m) with lists, O(n²) with a matrix.

## Depth-first search

> **Definition:** **Depth-first search** (DFS) follows one path as far as it can, then steps back and tries another. It uses recursion or a stack. It is used to find groups, cycles and orderings.

<!-- anim: graphlab-dfs -->

<!-- code: ch11/04_dfs.cpp predict -->

> **Most learners get stuck here: no seen array.** Graphs have cycles. Without marking visited vertices the search runs forever.

## Shortest paths: Dijkstra

> **Definition:** **Dijkstra's algorithm** finds the shortest distance from one start to every vertex when no edge is negative. It repeatedly finishes the nearest unfinished vertex. With a priority queue it takes O((n + m) log n).

Scroll to watch the distances shrink.


<!-- anim: graphlab-dijkstra -->

<!-- code: ch11/05_dijkstra.cpp predict -->

> **Most learners get stuck here: negative edges.** Dijkstra treats a finished distance as final. A negative edge can make it wrong. Use Bellman-Ford for those.

## Minimum spanning tree

> **Definition:** A **spanning tree** connects every vertex using n - 1 edges and no cycle. A **minimum spanning tree** (MST) is the one with the smallest total weight. It plans cheap cable, pipe or road networks.

### Prim's algorithm

> **Definition:** **Prim's algorithm** grows one tree from a start vertex. At each step it adds the cheapest edge that leads to a vertex outside the tree.

<!-- anim: graphlab-prim -->

<!-- code: ch11/06_prim.cpp predict -->

### Kruskal's algorithm

> **Definition:** **Kruskal's algorithm** takes edges from cheapest to dearest and keeps each one that does not make a cycle. A **union-find** (boss array) tells whether two vertices are already connected.

<!-- anim: graphlab-kruskal -->

<!-- code: ch11/07_kruskal.cpp predict -->

| | Prim | Kruskal |
|---|---|---|
| grows | one tree | many small trees that merge |
| needs | cheapest edge out of the tree | edges sorted by weight |
| good for | crowded graphs | graphs with few edges |

## All pairs: Floyd-Warshall

> **Definition:** The **Floyd-Warshall algorithm** finds the shortest distance between every pair of vertices. It allows one more vertex as a middle stop in each round. It takes O(n³) and handles negative edges, but not negative cycles.

<!-- anim: graphlab-floyd -->

<!-- code: ch11/08_floyd_warshall.cpp predict -->

## Choosing the algorithm

| Question | Use |
|---|---|
| can I reach it? | DFS or BFS |
| fewest edges | BFS |
| shortest distance, no negative edges | Dijkstra |
| shortest distance between all pairs | Floyd-Warshall |
| cheapest way to connect everything | Prim or Kruskal |

<!-- extra -->
## How to attack a new problem

The five-step method on "Friend circles" from the practice set: count the connected groups.

1. Understand: people are vertices, friendships are edges.
2. Examples: 5 people with friendships 1-2 and 3-4 give 3 groups.
3. Brute force: test every pair for a path. Far too slow.
4. Optimize: one search marks a whole group. Count how many times you start one: O(n + m).
5. Test: no edges, one vertex, everything connected.

<!-- /extra -->
## Where you see this

Maps, social networks, the order in which software packages are installed, computer networks and web search all work on graphs.

<!-- extra -->
## Pattern cards

> **Pattern:** "connected", "groups", "islands" → DFS or BFS from every unseen vertex.

> **Pattern:** "fewest moves" with equal steps → BFS.

> **Pattern:** "shortest" with lengths → Dijkstra.

> **Pattern:** "connect all with least cost" → minimum spanning tree.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- a vertex with no edges
- a graph in several pieces
- an edge from a vertex to itself, or the same edge twice
- start equal to target
- cycles
- distances that need `long long`

<!-- /extra -->
<!-- extra -->
## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run your edge-case checklist before you submit.

<!-- practice: ch11 -->

<!-- /extra -->