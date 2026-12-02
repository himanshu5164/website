# Chapter 9: Trees

## Folders inside folders

Open a folder on your computer. Inside are files and more folders, and those hold more again. Nothing loops back, and everything starts from one top folder. That shape is a tree.

> **Definition:** A **tree** is made of nodes joined by links, starting from one top node. Every other node has exactly one node above it, and there are no loops. Folders, family trees and web pages are trees.

## The words you need

<!-- anim: tree-explorer -->

<!-- flow: tree-parts -->

> **Definition:** The **root** is the top node. A node directly below another is its **child**, and the one above is its **parent**. Children of the same parent are **siblings**.

> **Definition:** A **leaf** is a node with no children. A node together with everything below it is a **subtree**. A link between a parent and a child is an **edge**.

> **Definition:** The **depth** of a node is the number of edges from the root down to it. The **height** of a tree is the depth of its deepest leaf. A tree with only a root has height 0.

> **Definition:** The **degree** of a node is the number of children it has. The **order** of a tree is the largest number of children a node is allowed to have. In a binary tree the order is 2.

> **Definition:** The **level** of a node is its depth, so the root is at level 0 and its children are at level 1. A **path** is a chain of edges from one node to another.

> **Definition:** Every node on the path from the root down to a node is its **ancestor**. Every node below a node is its **descendant**.

### Think of a family tree

| Tree word | In a family |
|---|---|
| root | the eldest person at the top |
| parent and child | a parent and a son or daughter |
| siblings | brothers and sisters, with the same parent |
| leaf | a person with no children |
| ancestors and descendants | everyone above you on your line, and everyone below you |
| depth or level | your generation number, counting the eldest as 0 |
| height | how many generations are below you on your longest line |
| subtree | you with all your descendants |

### How to find every term

1. Find the root: the node with no parent. Write level 0 beside it.
2. Number each row going down. The level of a node is its depth.
3. Count the children of each node. That is its degree. The biggest degree is the order of the tree.
4. Mark every node of degree 0 as a leaf. All other nodes are internal.
5. For height, start at the bottom. A leaf gets 0, and a parent gets 1 + the biggest height among its children.

> **Most learners get stuck here: depth and height.** Depth is dug from the top: count edges from the root down to the node. Height is hoisted from the bottom: count edges on the longest way from the node down to a leaf.

| Common mistake | Correct idea |
|---|---|
| height of a tree = number of levels | with the root at level 0, levels = height + 1 |
| two nodes on one level are siblings | siblings must share the same parent |
| degree counts the edge to the parent | in a tree, degree counts children only |
| a leaf has height 1 | a leaf has height 0 |
| a node is its own ancestor | ancestors start from the parent |

## Binary trees

> **Definition:** In a **binary tree** every node has at most two children, called the **left** child and the **right** child. Each node stores a value and two pointers.

<!-- flow: tree-parts -->

In this binary tree every node has at most two children. A is the root, D, H, I and G are leaves, and the height is 3.

| Kind | Meaning |
|---|---|
| full | every node has 0 or 2 children |
| complete | all levels full, except the last, filled from the left |
| perfect | all levels completely full |
| skewed | every node has only one child, like a list |

A binary tree of height h holds at most 2^(h + 1) - 1 nodes.

Some books use other names: **strictly binary** means full, "almost complete" means complete in the table above, and some call a perfect tree "complete". Read the definition in your course.

### Properties of binary trees

| For a binary tree of height h | Value |
|---|---|
| fewest nodes | h + 1 |
| most nodes | 2^(h + 1) - 1 |
| most nodes on level L | 2^L |
| leaves | nodes with two children + 1 |

**Worked example.** A tree has 5 nodes with one child and 10 nodes with two children. Leaves = 10 + 1 = 11. The one-child nodes do not change the answer.

### Storing a binary tree

> **Definition:** The **linked representation** stores each node separately, with a value and two pointers, `left` and `right`. A missing child is `nullptr`. It uses memory only for nodes that exist.

### Array representation

> **Definition:** The **array representation** stores a tree level by level. The root is in box 0. The children of box i are in boxes 2i + 1 and 2i + 2, and its parent is in box (i - 1) / 2. It suits complete trees, since a gap wastes a box.

<!-- code: ch09/08_array_tree.cpp predict -->

**Cost:** finding a child or a parent is O(1).

## Binary search tree

> **Definition:** A **binary search tree** (BST) is a binary tree in which every value in the left subtree is smaller than the node, and every value in the right subtree is bigger. So each comparison throws away one side.

<!-- flow: bst-tree -->

<!-- anim: ds-bst -->

### Insert

<!-- code: ch09/01_bst_insert.cpp predict -->

> **Most learners get stuck here: losing the new node.** The call returns the subtree's root. Write `root->left = insert(root->left, value);`. Calling it without storing the result forgets the new node.

### Search

<!-- code: ch09/02_bst_search.cpp predict -->

**Cost:** search, insert and delete take O(h), where h is the height. In a bushy tree h is about log n. In a skewed tree it is n.

## Traversals

> **Definition:** A **traversal** of a tree visits every node once. **Preorder** visits the node, then left, then right. **Inorder** visits left, node, right. **Postorder** visits left, right, node.

<!-- anim: tree-walk -->

<!-- code: ch09/03_traversals.cpp predict -->

| Traversal | Used for |
|---|---|
| preorder | copying a tree |
| inorder | reading a BST in sorted order |
| postorder | deleting a tree, adding up folder sizes |

> **Definition:** **Level-order** traversal visits the tree level by level, from the root downwards. It uses a queue, as in Chapter 7.

<!-- code: ch09/04_level_order.cpp predict -->

### Rebuilding a tree from two traversals

> **Definition:** **Reconstruction** builds the tree back from its traversal lists. Preorder tells you the root. Inorder tells you which values go left and which go right. This needs all values to be different.

<!-- code: ch09/09_rebuild_tree.cpp predict -->

**Cost:** O(n²) at worst, because of the search in the inorder list.

### Where each traversal helps

| Traversal | Use |
|---|---|
| inorder | values of a search tree in sorted order |
| preorder | copying a tree, writing prefix form |
| postorder | deleting a tree (children first), writing postfix form |

A tree shows a hierarchy, searches and inserts quickly when balanced, and lets you move a whole subtree by changing one link. Some books give an empty tree height -1.

<!-- extra -->
### Traversal practice

Take the tree with root 1, children 2 and 3, and children 4 and 5 under node 2.

1. Write the inorder, preorder and postorder.
2. A binary tree has 20 leaves. How many nodes have two children?
3. What is the largest number of nodes in a binary tree of height 3?

**Answers:** 1. inorder 4 2 5 1 3, preorder 1 2 4 5 3, postorder 4 5 2 3 1. 2. 19. 3. 15.

<!-- /extra -->
## Height and counting

<!-- code: ch09/05_height_count.cpp predict -->

## Delete

<!-- anim: tree-delete -->

<!-- code: ch09/06_bst_delete.cpp predict -->

> **Most learners get stuck here: two children.** You cannot simply remove the node. Copy in the smallest value from the right subtree, then delete that smaller node, which has at most one child.

## AVL tree: staying balanced

Inserting 10, 20, 30, 40 into a plain BST makes a straight line, and search becomes O(n).

> **Definition:** An **AVL tree** is a binary search tree in which the heights of the two sides of every node differ by at most 1. It repairs itself after each insert or delete. Its height stays O(log n).

> **Definition:** A **rotation** moves a child above its parent and re-hangs one subtree, without breaking the search order. A **right rotation** fixes a left-heavy node, a **left rotation** a right-heavy one.

Pick a case, then press Play to watch each rotation.

<!-- anim: avl-lab -->

<!-- code: ch09/07_avl.cpp predict -->

| Where the new value went | Fix |
|---|---|
| **LL**: left of the left child | one right rotation |
| **RR**: right of the right child | one left rotation |
| **LR**: right of the left child | left rotation on the child, then right |
| **RL**: left of the right child | right rotation on the child, then left |

<!-- flow: rotations -->

**Deleting from an AVL tree**

Delete as in a search tree, then walk back up. One delete may need rotations at more than one node. Press **Delete** in the AVL box on the website to watch.

| Unbalanced node | Heavy child | Case |
|---|---|---|
| left side taller | leans left or is level | **LL** |
| left side taller | leans right | **LR** |
| right side taller | leans right or is level | **RR** |
| right side taller | leans left | **RL** |

**Algorithm**

1. Find the value.
2. If its node has two children, swap it with the next bigger value.
3. Remove the node. An only child takes its place.
4. Walk back up and check the balance of every node.
5. Rotate each unbalanced node, using the table above.

**Pseudocode**

```text
ALGORITHM AVLDelete(tree, value)
  node ← find value
  IF node has two children
    swap value with the next bigger value
  END IF
  remove the node, its only child moves up
  FOR EACH node above it, from bottom to top
    IF balance is more than 1 or less than -1
      IF the heavy child leans the other way
        rotate the heavy child
      END IF
      rotate the node
    END IF
  END FOR
```

<!-- flow: avl-delete -->

## Red-black tree

> **Definition:** A **red-black tree** is a binary search tree whose nodes are coloured red or black. The colour rules stop any path from being more than twice as long as another. So its height stays O(log n).

The rules:

1. Every node is red or black.
2. The root is black.
3. A red node has no red child.
4. Every path from a node down to an empty place passes the same number of black nodes.

After an insert or delete it recolours nodes and rotates. It needs fewer rotations than an AVL tree, so C++ `map` and `set` are usually built on it.

<!-- anim: rb-lab -->

**A red-black tree that follows every rule**

<!-- flow: rb-tree -->

| What is wrong after an insert | Fix |
|---|---|
| parent is black | nothing |
| parent red, uncle red | recolour: parent and uncle black, grandparent red |
| parent red, uncle black, zigzag (LR or RL) | rotate at the parent, then do the next row |
| parent red, uncle black, straight line (LL or RR) | swap the colours of parent and grandparent, rotate at the grandparent |

<!-- flow: rb-fix -->

**Algorithm**

1. Insert the value as in a search tree and colour it red.
2. While its parent is red, look at the uncle.
3. Red uncle: recolour and move up to the grandparent.
4. Black uncle: straighten a zigzag, swap two colours and rotate.
5. Colour the root black.

**Pseudocode**

```text
ALGORITHM RBInsert(tree, value)
  z ← new red node holding value
  insert z as in a search tree
  WHILE parent of z is red
    IF uncle of z is red
      colour parent and uncle black
      colour grandparent red
      z ← grandparent
    ELSE
      IF z and its parent make a zigzag
        z ← parent
        rotate at z
      END IF
      colour parent black, grandparent red
      rotate at grandparent
    END IF
  END WHILE
  colour the root black
```

<!-- flow: rb-insert -->

**Deleting from a red-black tree**

| Deleting a node | Fix |
|---|---|
| red leaf | remove it |
| black node with a red child | the child takes its place and turns black |
| black leaf, red sibling | swap colours of sibling and parent, rotate the parent, look again |
| black leaf, sibling with black children | colour the sibling red, move the problem up |
| black leaf, near nephew red | rotate the sibling, then do the next row |
| black leaf, far nephew red | recolour and rotate the parent: finished |

Press **Delete** in the red-black tree box on the website to watch these.

**Algorithm**

1. Find the node. If it has two children, swap it with the next bigger value.
2. A red node is simply removed.
3. A black node with a red child: the child takes its place and turns black.
4. A black leaf leaves a black node missing: repair it with the sibling and its children.
5. Remove the leaf.

**Pseudocode**

```text
ALGORITHM RBDelete(tree, value)
  node ← find value
  IF node has two children
    swap value with the next bigger value
  END IF
  IF node is red
    remove node
  ELSE IF node has a child
    put the child in its place and colour it black
  ELSE
    x ← node
    WHILE x is not the root AND x is black
      IF sibling is red
        swap colours, rotate parent toward x
      END IF
      IF both nephews are black
        colour sibling red
        x ← parent
      ELSE
        IF far nephew is black
          colour near nephew black, sibling red
          rotate sibling away from x
        END IF
        recolour, rotate parent toward x
        x ← root
      END IF
    END WHILE
    colour x black
    remove node
  END IF
```

<!-- flow: rb-delete -->

## B tree

> **Definition:** A **B tree** is a search tree in which one node holds many keys in order and has many children. All leaves are at the same depth. A B tree of order m allows at most m children per node.

<!-- flow: b-tree -->

Reading from a disk is slow, and a disk delivers a whole block at once. A fat node fills one block, so a tree with millions of keys is only a few levels deep.

When a node gets too many keys it **splits** in two, and the middle key moves up to the parent. The tree grows at the root.

A node of a B tree of order 3 holds at most 2 keys. Adding a third makes it split:

<!-- flow: b-split -->

<!-- anim: btree-lab -->

**Algorithm**

1. Walk down to the leaf where the key belongs.
2. Put the key there, keeping the keys in order.
3. If the node now has too many keys, split it around the middle key.
4. Move the middle key up to the parent, or make a new root.
5. Repeat upwards while a node is too full.

**Pseudocode**

```text
ALGORITHM BTreeInsert(tree, key)
  node ← leaf where key belongs
  put key in node in order
  WHILE node has more than order - 1 keys
    split node around the middle key
    IF node is the root
      make a new root
    END IF
    move the middle key to the parent
    node ← parent
  END WHILE
```

<!-- flow: btree-insert -->

**Deleting from a B tree**

A node other than the root must keep at least ⌈m/2⌉ - 1 keys, where m is the order.

**Algorithm**

1. Find the key.
2. If it is in an inner node, put the key just before it in its place and delete that one from its leaf.
3. Remove the key from the leaf.
4. If a node has too few keys, borrow from a sibling through the parent.
5. If no sibling can spare one, merge. An empty root is dropped.

**Pseudocode**

```text
ALGORITHM BTreeDelete(tree, key)
  node ← node holding key
  IF node is not a leaf
    replace key with the biggest key on its left
    node ← the leaf that key came from
  END IF
  remove the key from node
  WHILE node is not the root AND has too few keys
    IF a sibling can spare a key
      move a key through the parent
    ELSE
      merge node, sibling and the parent key
    END IF
    node ← parent
  END WHILE
  IF root has no keys
    its only child becomes the root
  END IF
```

<!-- flow: btree-delete -->

## B+ tree

> **Definition:** A **B+ tree** is a B tree that keeps all records in the leaves. The inner nodes hold only keys that guide the search. The leaves are linked in order.

Linked leaves make range queries fast: find the first key, then walk along. Database indexes are usually B+ trees.

<!-- flow: b-plus-tree -->

<!-- anim: bplus-lab -->

| | B tree | B+ tree |
|---|---|---|
| records are in | every node | leaves only |
| a key appears | once | in a leaf, and maybe again above |
| leaves | not linked | linked in order |
| range search | walks up and down | walks along the leaves |

**Algorithm**

1. Walk down to the leaf where the key belongs.
2. Put the key there in order.
3. If a leaf is too full, split it and copy the first key of the right half up.
4. If an inner node is too full, split it and move the middle key up.
5. Keep the leaves linked from left to right.

**Pseudocode**

```text
ALGORITHM BPlusInsert(tree, key)
  node ← leaf where key belongs
  put key in node in order
  WHILE node has more than order - 1 keys
    split node at the middle
    IF node is a leaf
      copy the first right key to the parent
      link the two leaves
    ELSE
      move the middle key to the parent
    END IF
    node ← parent
  END WHILE
```

<!-- flow: bplus-insert -->

**Deleting from a B+ tree**

A leaf must keep at least ⌈(m - 1)/2⌉ keys. A guide key in an inner node may stay after its record is gone.

**Algorithm**

1. Go down to the leaf that holds the key.
2. Remove it from the leaf.
3. If the leaf has too few keys, borrow from a sibling and update the parent key.
4. Otherwise merge two leaves and drop the parent key.
5. Fix inner nodes the same way as in a B tree.

**Pseudocode**

```text
ALGORITHM BPlusDelete(tree, key)
  node ← leaf holding key
  remove the key from node
  WHILE node is not the root AND has too few keys
    IF a sibling can spare a key
      borrow it and update the parent key
    ELSE IF node is a leaf
      merge the two leaves and drop the parent key
    ELSE
      merge the nodes and pull the parent key down
    END IF
    node ← parent
  END WHILE
  IF root has no keys
    its only child becomes the root
  END IF
```

<!-- flow: bplus-delete -->

## Comparing the trees

| Tree | Children per node | Balanced | Search | Used in |
|---|---|---|---|---|
| plain BST | 2 | no | O(n) at worst | learning, random data |
| AVL | 2 | strictly | O(log n) | many searches, few changes |
| red-black | 2 | loosely | O(log n) | C++ `map` and `set` |
| B tree | many | yes | O(log n) | file systems |
| B+ tree | many | yes | O(log n) | database indexes |
| heap (Chapter 10) | 2 | complete | O(n) | priority queues |

> **STL way:** `set` and `map` keep keys sorted in a balanced tree, with O(log n) insert, find and erase. `lower_bound` finds the first key that is not smaller than the one you give.

<!-- extra -->
## How to attack a new problem

The five-step method on "The k-th smallest" from the practice set: print the k-th smallest value in a BST.

1. Understand: values are in a BST, and k counts from 1.
2. Examples: in `50 30 70 20 40`, the 2nd smallest is 30.
3. Brute force: copy all values into an array and sort. O(n log n).
4. Optimize: inorder already visits in sorted order. Count while walking and stop at k.
5. Test: k = 1, k = n, a skewed tree.

<!-- /extra -->
## Where you see this

Your computer's folders, the structure of a web page, auto-complete, database indexes and the `map` in C++ are all trees.

<!-- extra -->
## Pattern cards

> **Pattern:** "folders", "hierarchy", "family" → tree.

> **Pattern:** a question about a whole tree → ask both subtrees, then combine.

> **Pattern:** sorted order with frequent inserts → balanced BST (`set`, `map`).

> **Pattern:** "level by level", "shortest depth" → queue, level order.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- empty tree (`nullptr`)
- one node
- a skewed tree
- deleting the root
- a value that is not in the tree
- equal values: decide where they go

<!-- /extra -->
<!-- extra -->
## Practice

The ladder goes from easy to medium. Solve them in order, from a blank file, and run your edge-case checklist before you submit.

<!-- practice: ch09 -->

<!-- /extra -->