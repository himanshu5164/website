# Chapter 6: Linked lists

## A playlist that knows what comes next

Your music app plays a song, and when it ends, it knows which song comes next. Add a song in the middle and the others do not move: the song before it now leads to the new one. A linked list stores data the same way.

> **Definition:** A **linked list** is a chain of boxes where each box holds a value and tells you where the next box is. The boxes can sit anywhere in memory, and you reach them one after another from the first.

## Why not just an array?

An array keeps its values side by side. To insert at the front you must shift every value one place right, and the size is fixed when you create it.

A linked list can put each box anywhere in memory. Inserting changes arrows, and the list grows one box at a time.

## Addresses and pointers

> **Definition:** Every variable lives somewhere in memory. That place has a number called its **address**. Writing `&` before a variable name gives you its address.

> **Definition:** A **pointer** is a variable that stores an address. `Node* p` means "p stores the address of a Node". Writing `*p` reaches the value stored at that address.

> **Definition:** **nullptr** is the value of a pointer that points at nothing. It marks the end of a linked list. Following it crashes the program, so check first.

Think of a house address written on paper. The paper is not the house. It tells you where to go. Copy the paper and you have two notes about one house.

## One node

> **Definition:** A **struct** is your own type that groups several variables under one name. Each variable inside is called a member. You reach it with `.`, or with `->` through a pointer.

> **Definition:** A **node** is one box of a linked list: a value, plus a pointer called `next` to the following node. Nodes linked this way form the chain, and the last node has `next` equal to `nullptr`.

> **Definition:** The **heap** is the memory a program asks for while it runs. `new` makes a variable there and gives back its address. That memory stays yours until you give it back with `delete`.

> **Definition:** The **head** is the pointer to the first node. Lose the head and you lose the whole list. When the first node changes, the head must change too.

A node has two parts. **data** holds the value (in the code it is called `value` or `song`). **next** holds the address of the node after it. The addresses in the picture are made up: real ones are longer.

<!-- flow: node-parts -->

`p->value` means "go to the node that p points at, and take its value". The last node has `next` equal to `nullptr`.

<!-- code: ch06/01_playlist.cpp predict -->

> **Most learners get stuck here: moving the pointer.** `curr = curr->next;` does not change the list. It only moves `curr` to the next box. Forget that line and the loop never ends.

## Walking the list

> **Definition:** To **traverse** a list means to visit its nodes one by one, from the head to `nullptr`. It takes O(n) time for n nodes. Counting and searching are both traversals.

<!-- flow: list-search -->

<!-- anim: ds-list-search -->

An array can jump straight to `a[500]`. A linked list cannot: to reach the 500th node you must pass the 499 before it.

<!-- code: ch06/02_length_search.cpp predict -->

### Dry run

`contains(head, 20)` on the list 10, 20, 30:

| step | curr holds | equals 20? | what happens |
|---|---|---|---|
| 1 | 10 | no | move to next |
| 2 | 20 | yes | return true |

**Cost:** both walks may visit every node: O(n).

## Inserting

Try it yourself. Add a node at the front or in the middle, and watch which arrows change.

<!-- flow: list-kinds -->

<!-- anim: ds-list -->

<!-- code: ch06/03_insert.cpp predict -->

> **Most learners get stuck here: the order of the two lines.** First `fresh->next` takes the old arrow, then `spot->next` points at `fresh`. Swap them and the rest of the list is lost, because nothing remembers where it was.

**Cost:** O(1) when you already hold the node. Finding that node takes O(n).

### Linked list: insert at the beginning

> **Definition:** **Insertion at the beginning** of a list makes a new node that points at the old head. The new node becomes the head. No walking is needed.

<!-- code: ch06/10_insert_begin.cpp predict -->

**Cost:** O(1).

### Linked list: insert at the end

> **Definition:** **Insertion at the end** of a list adds a node after the last one. You must walk from the head to find the last node. The new node points at nullptr.

<!-- code: ch06/11_insert_end.cpp predict -->

**Cost:** O(n) for the walk.

### Linked list: insert at any position

> **Definition:** **Insertion at a position** puts a new node so that it gets number pos, counting from 0. You stop at the node before that place, then change two arrows. This code expects pos from 0 to the length of the list.

<!-- code: ch06/12_insert_position.cpp predict -->

**Cost:** O(pos) for the walk, O(n) at worst.

## Deleting

> **Definition:** `delete` gives a node's memory back. A node you can no longer reach and never deleted is a **memory leak**. Leaks pile up and waste memory in programs that run for a long time.

> **Definition:** A **dangling pointer** still holds the address of a deleted node. Following it is a bug. After `delete`, set it to `nullptr` or stop using it.

<!-- code: ch06/04_delete.cpp predict -->

Two cases: the first node has nothing before it, so the head moves. Every other node is removed by the node before it.

> **Most learners get stuck here: an empty list.** `head->value` crashes when `head` is `nullptr`. Check for `nullptr` first.

### Linked list: delete from the beginning

> **Definition:** **Deletion at the beginning** of a list removes the first node. The head moves to the second node, then the old node is freed. No walking is needed.

<!-- code: ch06/13_delete_begin.cpp predict -->

**Cost:** O(1).

### Linked list: delete from the end

> **Definition:** **Deletion at the end** of a list removes the last node. You walk to the second last node, because its arrow must become nullptr. A list with one node becomes empty.

<!-- code: ch06/14_delete_end.cpp predict -->

**Cost:** O(n) for the walk.

### Linked list: delete from any position

> **Definition:** **Deletion at a position** removes the node number pos, counting from 0. The node before it is pointed past it, then the removed node is freed. This code expects a position that exists.

<!-- code: ch06/15_delete_position.cpp predict -->

**Cost:** O(pos) for the walk, O(n) at worst.

<!-- extra -->
## Reversing a list

Turn every arrow around. Scroll and watch the arrows flip one at a time.

<!-- anim: reverse-list -->

<!-- code: ch06/05_reverse.cpp predict -->

**Cost:** one walk, O(n) time, and only three pointers of extra memory, O(1).

<!-- /extra -->
## Next and previous

> **Definition:** In a **doubly linked list** each node has two pointers, `next` and `prev`, so you can walk both ways. The price is one extra pointer in every node, and two links to fix on each change.

<!-- flow: doubly-list -->

<!-- anim: ds-list-double -->

The "previous song" button needs `prev`. The price is one more pointer in every node, and more arrows to fix on each insert and delete.

<!-- code: ch06/07_doubly.cpp predict -->

> **Most learners get stuck here: updating only one side.** Deleting needs both `next` and `prev` fixed. The first and last nodes have a `nullptr` on one side, so check before using `prev->next` or `next->prev`.

### Doubly list: insert at the beginning

> **Definition:** **Insertion at the beginning** of a doubly linked list adds a node before the head. Two arrows join it: its next, and the prev of the old first node. The new node becomes the head.

<!-- code: ch06/16_doubly_insert_begin.cpp predict -->

**Cost:** O(1).

### Doubly list: insert at the end

> **Definition:** **Insertion at the end** of a doubly linked list adds a node after the last one. The new node points back to the old last node. You walk from the head to find that node.

<!-- code: ch06/17_doubly_insert_end.cpp predict -->

**Cost:** O(n) for the walk.

### Doubly list: insert at any position

> **Definition:** **Insertion at a position** in a doubly linked list puts a node between two neighbours. Four arrows are set: two in the new node and one in each neighbour. This code expects pos of 1 or more.

<!-- code: ch06/18_doubly_insert_position.cpp predict -->

**Cost:** O(pos) for the walk.

### Doubly list: delete from the beginning

> **Definition:** **Deletion at the beginning** of a doubly linked list removes the head. The second node gets a prev of nullptr. Deleting from an empty list is called **underflow**.

<!-- code: ch06/19_doubly_delete_begin.cpp predict -->

**Cost:** O(1).

### Doubly list: delete from the end

> **Definition:** **Deletion at the end** of a doubly linked list removes the last node. Its prev pointer leads straight to the new last node, so you need only one pointer for the walk.

<!-- code: ch06/20_doubly_delete_end.cpp predict -->

**Cost:** O(n) for the walk.

### Doubly list: delete from any position

> **Definition:** **Deletion at a position** in a doubly linked list joins the two neighbours of a node to each other. You can walk to the node itself, since it knows the one before. This code expects pos of 1 or more.

<!-- code: ch06/21_doubly_delete_position.cpp predict -->

**Cost:** O(pos) for the walk.

## Circular linked list

> **Definition:** In a **circular linked list** the last node points back to the first, so the walk never reaches `nullptr`. It suits things that repeat, such as players taking turns. You decide when to stop walking.

<!-- flow: circular-list -->

<!-- anim: ds-list-circular -->

<!-- code: ch06/08_circular.cpp predict -->

> **Most learners get stuck here: the endless loop.** `while (curr != nullptr)` never stops on a circle. Count turns, or stop when you are back at the head.

### Circular list: insert at the beginning

> **Definition:** **Insertion at the beginning** of a circular list adds a node before the head. The last node must be changed too, because it has to point at the new head. Finding it takes a full round.

<!-- code: ch06/22_circular_insert_begin.cpp predict -->

**Cost:** O(n).

### Circular list: insert at the end

> **Definition:** **Insertion at the end** of a circular list links a node between the last node and the head. The steps match insertion at the beginning, but the head stays the same.

<!-- code: ch06/23_circular_insert_end.cpp predict -->

**Cost:** O(n).

### Circular list: insert at any position

> **Definition:** **Insertion at a position** in a circular list works like in a singly linked list. The circle stays closed on its own. This code expects pos of 1 or more.

<!-- code: ch06/24_circular_insert_position.cpp predict -->

**Cost:** O(pos) for the walk.

### Circular list: delete from the beginning

> **Definition:** **Deletion at the beginning** of a circular list removes the head. The last node is pointed at the second node, which becomes the head. A list with one node becomes empty.

<!-- code: ch06/25_circular_delete_begin.cpp predict -->

**Cost:** O(n).

### Circular list: delete from the end

> **Definition:** **Deletion at the end** of a circular list removes the node before the head. You stop at the second last node and point it back to the head.

<!-- code: ch06/26_circular_delete_end.cpp predict -->

**Cost:** O(n).

### Circular list: delete from any position

> **Definition:** **Deletion at a position** in a circular list points the node before it past it. The circle stays closed. This code expects pos of 1 or more, and less than the length.

<!-- code: ch06/27_circular_delete_position.cpp predict -->

**Cost:** O(pos) for the walk.

### Circular doubly linked list

> **Definition:** A **circular doubly linked list** is closed in both directions. The next of the last node is the first node, and the prev of the first node is the last. So the head can reach the last node in one step.

<!-- code: ch06/28_circular_doubly.cpp predict -->

**Cost:** insert at the end is O(1).

### Circular lists: advantages and disadvantages

| Advantages | Disadvantages |
|---|---|
| you can reach every node from any node | harder to write and debug |
| no nullptr at the end to check | a wrong loop never stops |
| good for turns that repeat, like players in a game | a circular doubly list needs two pointers per node |
| with a tail pointer, insert at both ends is O(1) | the code needs care to find where a round ends |

## Using a list: adding polynomials

> **Definition:** A **polynomial** is a sum of terms such as 5x^2 + 4x + 2. Each term has a **coefficient** (the 5) and a **power** (the 2). A linked list can keep one node for each term.

Most powers may be missing: x^100 + 1 has only two terms. A list stores only the terms that exist, while an array would need 101 boxes.

<!-- flow: poly-list -->

<!-- anim: ds-poly -->

<!-- code: ch06/09_polynomial.cpp predict -->

**Cost:** one walk over both lists, O(n + m).

<!-- extra -->
## Array or linked list?

| Job | Array | Linked list |
|---|---|---|
| read item number i | O(1) | O(n) |
| search for a value | O(n) | O(n) |
| insert at the front | O(n) | O(1) |
| delete a node you hold the pointer before | O(n) | O(1) |
| extra memory per item | none | one pointer |

## C++ already has one

In real programs you rarely write your own. `<list>` has a doubly linked list.

<!-- code: ch06/06_std_list.cpp predict -->

> **STL way:** `push_front`, `push_back` and `remove` do the pointer work for you, and `list` deletes its own nodes.

<!-- /extra -->
<!-- extra -->
## Quick quiz

1. When does a linked list overflow?
2. Which list lets you walk both ways?
3. What does the last node of a circular list point to?

**Answers:** (1) when there is no free memory for a new node, (2) a doubly linked list, (3) the first node.

<!-- /extra -->
<!-- extra -->
## How to attack a new problem

The five-step method on "The middle coach" from the practice set: print the middle value of a list.

1. Understand: you get a list, and you want the value halfway along.
2. Examples: `1 2 3 4 5` gives 3. `1 2 3 4` gives 3, the second of the two middle values.
3. Brute force: count the nodes, then walk half that many. Two walks.
4. Optimize: move one pointer 1 step and another 2 steps. When the fast one runs out, the slow one is in the middle. One walk.
5. Test: one node, two nodes, odd length and even length.

<!-- /extra -->
## Where you see this

The back and forward history of a music player, the undo steps in an editor and the list of free memory blocks inside an operating system can all be kept as linked lists. Stacks and queues in the next chapter can be built from them too.

<!-- extra -->
## Pattern cards

> **Pattern:** "middle of the list", "is there a loop?" → two pointers, one slow and one fast.

> **Pattern:** "reverse", "turn around" → three pointers: prev, curr, after.

> **Pattern:** the first node may change → return the new head, or put a dummy node in front.

> **Pattern:** need `a[i]` often → use an array, not a linked list.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- empty list (`head` is `nullptr`)
- one node, and two nodes
- the target is the first node, or the last node
- the same value many times in a row
- `curr->next` read only after checking `curr`
- no use of a pointer after `delete`

<!-- /extra -->
<!-- extra -->
## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run your edge-case checklist before you submit.

<!-- practice: ch06 -->

<!-- /extra -->