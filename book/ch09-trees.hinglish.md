# Chapter 9: Trees

## Folder ke andar folder

Computer pe ek folder kholo. Andar files aur aur folders hain, aur unke andar phir. Kuch bhi ghoom ke wapas nahi aata, aur sab ek upar wale folder se shuru hota hai. Yeh shape tree hai.

> **Definition:** **Tree** links se jude nodes se banta hai, jo ek upar wale node se shuru hota hai. Har doosre node ke upar exactly ek node hota hai, aur koi loop nahi. Folders, family tree aur web pages tree hain.

## Zaroori shabd

<!-- anim: tree-explorer -->

<!-- flow: tree-parts -->

> **Definition:** **Root** sabse upar wala node hai. Kisi node ke theek neeche wala uska **child** hai, aur upar wala **parent**. Same parent ke bachche **siblings** hain.

> **Definition:** **Leaf** woh node hai jiske koi bachche nahi. Ek node aur uske neeche ka sab kuch **subtree** hai. Parent aur child ke beech ka link **edge** hai.

> **Definition:** Node ki **depth** root se us tak edges ki ginti hai. Tree ki **height** uske sabse gehre leaf ki depth hai. Sirf root wale tree ki height 0 hai.

> **Definition:** Node ki **degree** uske bachchon ki ginti hai. Tree ka **order** woh sabse badi ginti hai jitne bachche ek node ke ho sakte hain. Binary tree mein order 2 hai.

> **Definition:** Node ka **level** uski depth hai, toh root level 0 pe aur uske bachche level 1 pe. **Path** ek node se doosre tak edges ki chain hai.

> **Definition:** Root se kisi node tak ke path ka har node uska **ancestor** hai. Kisi node ke neeche ka har node uska **descendant** hai.

### Family tree jaisa socho

| Tree ka shabd | Family mein |
|---|---|
| root | sabse upar wale bade-buzurg |
| parent aur child | maa-baap aur beta ya beti |
| siblings | bhai-behen, jinka parent same ho |
| leaf | jiske bachche na ho |
| ancestors aur descendants | line mein upar ke sab log, aur neeche ke sab log |
| depth ya level | generation number, sabse bade ko 0 maano |
| height | sabse lambi line mein tumse neeche kitni generations |
| subtree | tum aur tumhare saare descendants |

### Har term kaise nikalein

1. Root dhoondho: jis node ka parent nahi. Uske saath level 0 likho.
2. Neeche jaate hue har row ko number do. Node ka level hi uski depth hai.
3. Har node ke children gino. Yahi degree hai. Sabse badi degree tree ka order hai.
4. Degree 0 wale har node ko leaf mark karo. Baaki sab internal nodes.
5. Height ke liye neeche se shuru karo. Leaf ko 0, aur parent ko 1 + bachchon ki sabse badi height.

> **Yahan sab phaste hain: depth aur height.** Depth upar se naapte hain: root se node tak ke edges gino. Height neeche se: node se leaf tak ke sabse lambe raaste ke edges gino.

| Aam galti | Sahi baat |
|---|---|
| tree ki height = levels ki ginti | root level 0 pe ho toh levels = height + 1 |
| ek level ke do nodes siblings hain | siblings ka parent same hona chahiye |
| degree mein parent wali edge bhi gino | tree mein degree sirf children ginti hai |
| leaf ki height 1 hai | leaf ki height 0 hai |
| node khud apna ancestor hai | ancestors parent se shuru hote hain |

## Binary trees

> **Definition:** **Binary tree** mein har node ke zyaada se zyaada do bachche hote hain, **left** child aur **right** child. Har node ek value aur do pointers rakhta hai.

<!-- flow: tree-parts -->

Is binary tree mein har node ke zyada se zyada do children hain. A root hai, D, H, I aur G leaves hain, aur height 3 hai.

| Kism | Matlab |
|---|---|
| full | har node ke 0 ya 2 bachche |
| complete | saare levels bhare, aakhri left se bhara |
| perfect | saare levels poore bhare |
| skewed | har node ka ek hi bachcha, list jaisa |

Height h wale binary tree mein zyaada se zyaada 2^(h + 1) - 1 nodes hote hain.

Kuch kitaabein doosre naam use karti hain: **strictly binary** matlab full, "almost complete" matlab upar table wala complete, aur kuch perfect tree ko "complete" kehti hain. Apne course ki definition padho.

### Binary tree ki properties

| Height h wale binary tree ke liye | Value |
|---|---|
| kam se kam nodes | h + 1 |
| zyada se zyada nodes | 2^(h + 1) - 1 |
| level L pe zyada se zyada nodes | 2^L |
| leaves | do bachchon wale nodes + 1 |

**Hal kiya example.** Tree mein 5 nodes ka ek bachcha hai aur 10 nodes ke do. Leaves = 10 + 1 = 11. Ek bachche wale nodes se jawab nahi badalta.

### Binary tree store karna

> **Definition:** **Linked representation** har node alag rakhta hai, ek value aur do pointers `left` aur `right` ke saath. Jo bachcha nahi, woh `nullptr`. Memory sirf maujood nodes ke liye lagti hai.

### Array representation

> **Definition:** **Array representation** tree ko level by level rakhta hai. Root dabba 0 mein. Dabba i ke bachche dabba 2i + 1 aur 2i + 2 mein, aur parent dabba (i - 1) / 2 mein. Complete trees ke liye sahi, kyunki khali jagah dabba waste karti hai.

<!-- code: ch09/08_array_tree.cpp predict -->

**Cost:** child ya parent dhoondhna O(1) hai.

## Binary search tree

> **Definition:** **Binary search tree** (BST) woh binary tree hai jisme left subtree ki har value node se chhoti hai, aur right subtree ki har value badi. Isliye har comparison ek side phenk deta hai.

<!-- flow: bst-tree -->

<!-- anim: ds-bst -->

### Insert

<!-- code: ch09/01_bst_insert.cpp predict -->

> **Yahan sab phaste hain: naya node kho dena.** Call subtree ka root lautati hai. `root->left = insert(root->left, value);` likho. Result store kiye bina call karoge toh naya node bhool jaayega.

### Search

<!-- code: ch09/02_bst_search.cpp predict -->

**Cost:** search, insert aur delete O(h) lete hain, h height hai. Ghane tree mein h lagbhag log n. Skewed tree mein n.

## Traversals

> **Definition:** Tree ka **traversal** har node ko ek baar dekhta hai. **Preorder** node, phir left, phir right dekhta hai. **Inorder** left, node, right. **Postorder** left, right, node.

<!-- anim: tree-walk -->

<!-- code: ch09/03_traversals.cpp predict -->

| Traversal | Use |
|---|---|
| preorder | tree copy karna |
| inorder | BST ko sorted order mein padhna |
| postorder | tree delete karna, folder sizes jodna |

> **Definition:** **Level-order** traversal tree ko level by level dekhta hai, root se neeche. Yeh queue use karta hai, jaise Chapter 7 mein.

<!-- code: ch09/04_level_order.cpp predict -->

### Do traversals se tree wapas banana

> **Definition:** **Reconstruction** traversal lists se tree wapas banata hai. Preorder root batata hai. Inorder batata hai ki kaunsi values left aur kaunsi right jaayengi. Iske liye saari values alag honi chahiye.

<!-- code: ch09/09_rebuild_tree.cpp predict -->

**Cost:** worst case O(n²), inorder list mein search ki wajah se.

### Kaunsa traversal kahan kaam aata hai

| Traversal | Use |
|---|---|
| inorder | search tree ki values sorted order mein |
| preorder | tree copy karna, prefix form likhna |
| postorder | tree delete karna (pehle bachche), postfix form likhna |

Tree hierarchy dikhata hai, balanced ho toh search aur insert tez karta hai, aur ek link badalke poora subtree hila sakte ho. Kuch kitaabein khali tree ki height -1 maanti hain.

<!-- extra -->
### Traversal practice

Aisa tree lo: root 1, uske bachche 2 aur 3, aur node 2 ke neeche 4 aur 5.

1. Inorder, preorder aur postorder likho.
2. Binary tree mein 20 leaves hain. Kitne nodes ke do bachche hain?
3. Height 3 wale binary tree mein zyada se zyada kitne nodes?

**Answers:** 1. inorder 4 2 5 1 3, preorder 1 2 4 5 3, postorder 4 5 2 3 1. 2. 19. 3. 15.

<!-- /extra -->
## Height aur ginti

<!-- code: ch09/05_height_count.cpp predict -->

## Delete

<!-- anim: tree-delete -->

<!-- code: ch09/06_bst_delete.cpp predict -->

> **Yahan sab phaste hain: do bachche.** Node seedha nahi hata sakte. Right subtree ki sabse chhoti value copy karo, phir us chhote node ko delete karo, jiske zyaada se zyaada ek bachcha hai.

## AVL tree: balance mein rehna

10, 20, 30, 40 ko saade BST mein daalo toh seedhi line banti hai, aur search O(n) ho jaata hai.

> **Definition:** **AVL tree** woh binary search tree hai jisme har node ki dono sides ki height mein zyaada se zyaada 1 ka fark hota hai. Har insert ya delete ke baad yeh khud theek hota hai. Height O(log n) rehti hai.

> **Definition:** **Rotation** bachche ko parent ke upar le jaata hai aur ek subtree dobara latkaata hai, search order tode bina. **Right rotation** left-bhaari node theek karta hai, **left rotation** right-bhaari.

Case chuno, phir Play dabake har rotation dekho.

<!-- anim: avl-lab -->

<!-- code: ch09/07_avl.cpp predict -->

| Nayi value kahan gayi | Fix |
|---|---|
| **LL**: left child ke left | ek right rotation |
| **RR**: right child ke right | ek left rotation |
| **LR**: left child ke right | child pe left rotation, phir right |
| **RL**: right child ke left | child pe right rotation, phir left |

<!-- flow: rotations -->

**AVL tree se delete**

Search tree ki tarah delete karo, phir upar wapas chalo. Ek delete mein ek se zyada nodes pe rotation lag sakta hai. Website ke AVL box mein **Delete** dabake dekho.

| Unbalanced node | Bhaari child | Case |
|---|---|---|
| left side lamba | left jhuka ya barabar | **LL** |
| left side lamba | right jhuka | **LR** |
| right side lamba | right jhuka ya barabar | **RR** |
| right side lamba | left jhuka | **RL** |

**Algorithm**

1. Value dhoondho.
2. Uske node ke do children hon toh agli badi value se swap karo.
3. Node hatao. Akela child uski jagah leta hai.
4. Upar wapas chalo aur har node ka balance check karo.
5. Har unbalanced node ko upar wali table se rotate karo.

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

> **Definition:** **Red-black tree** woh binary search tree hai jiske nodes red ya black rang ke hote hain. Rang ke rules kisi raaste ko doosre se do guna se zyaada lamba nahi hone dete. Isliye height O(log n) rehti hai.

Rules:

1. Har node red ya black hai.
2. Root black hai.
3. Red node ka koi child red nahi.
4. Kisi node se neeche khali jagah tak har raaste mein black nodes barabar hain.

Insert ya delete ke baad yeh rang badalta aur rotate karta hai. AVL se kam rotations lagte hain, isliye C++ ke `map` aur `set` aam taur pe isi pe bante hain.

<!-- anim: rb-lab -->

**Saare rules maanne wala red-black tree**

<!-- flow: rb-tree -->

| Insert ke baad kya galat | Fix |
|---|---|
| parent black | kuch nahi |
| parent red, uncle red | recolour: parent aur uncle black, grandparent red |
| parent red, uncle black, zigzag (LR ya RL) | parent pe rotate karo, phir agli row wala kaam |
| parent red, uncle black, seedhi line (LL ya RR) | parent aur grandparent ke rang badlo, grandparent pe rotate |

<!-- flow: rb-fix -->

**Algorithm**

1. Value ko search tree ki tarah daalo aur red karo.
2. Jab tak parent red hai, uncle dekho.
3. Red uncle: recolour karo aur grandparent pe jao.
4. Black uncle: zigzag seedha karo, do rang badlo aur rotate karo.
5. Root ko black karo.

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

**Red-black tree se delete**

| Node delete karte waqt | Fix |
|---|---|
| red leaf | hata do |
| black node, red child | child uski jagah le aur black bane |
| black leaf, red sibling | sibling aur parent ke rang badlo, parent pe rotate, phir dekho |
| black leaf, sibling ke children black | sibling red karo, problem upar le jao |
| black leaf, paas wala nephew red | sibling pe rotate, phir agli row |
| black leaf, door wala nephew red | recolour aur parent pe rotate: khatam |

Website ke red-black tree box mein **Delete** dabake yeh dekho.

**Algorithm**

1. Node dhoondho. Do children hain toh agli badi value se swap karo.
2. Red node seedha hata do.
3. Black node ka red child: child uski jagah le aur black bane.
4. Black leaf hatane se ek black kam padta hai: sibling aur uske children se theek karo.
5. Leaf hatao.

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

> **Definition:** **B tree** woh search tree hai jisme ek node order mein kai keys rakhta hai aur uske kai bachche hote hain. Saare leaves same depth pe hote hain. Order m wale B tree mein har node ke zyaada se zyaada m bachche.

<!-- flow: b-tree -->

Disk se padhna slow hai, aur disk ek poora block ek saath deti hai. Mota node ek block bharta hai, toh lakhon keys wala tree sirf kuch levels gehra hota hai.

Node mein zyaada keys ho jaayein toh woh do mein **split** hota hai, aur beech wali key parent mein jaati hai. Tree root pe badhta hai.

Order 3 wale B tree ke node mein max 2 keys. Teesri aate hi split hota hai:

<!-- flow: b-split -->

<!-- anim: btree-lab -->

**Algorithm**

1. Us leaf tak jao jahan key jaani hai.
2. Key ko order mein wahan rakho.
3. Node mein zyada keys ho jaayein toh beech wali key ke around split karo.
4. Beech wali key parent mein upar bhejo, ya naya root banao.
5. Upar tak dohrao jab tak koi node zyada full ho.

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

**B tree se delete**

Root ke alawa har node mein kam se kam ⌈m/2⌉ - 1 keys, jahan m order hai.

**Algorithm**

1. Key dhoondho.
2. Key inner node mein ho toh usse theek pehle wali key uski jagah rakho aur use leaf se delete karo.
3. Leaf se key hatao.
4. Node mein keys kam hon toh parent ke through sibling se udhaar lo.
5. Koi sibling na de sake toh merge karo. Khali root hata do.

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

> **Definition:** **B+ tree** woh B tree hai jo saare records leaves mein rakhta hai. Andar ke nodes sirf search ko raasta dikhane wali keys rakhte hain. Leaves order mein jude hote hain.

Jude leaves se range queries tez hoti hain: pehli key dhoondho, phir chalte jao. Database indexes aam taur pe B+ trees hote hain.

<!-- flow: b-plus-tree -->

<!-- anim: bplus-lab -->

| | B tree | B+ tree |
|---|---|---|
| records kahan | har node mein | sirf leaves mein |
| key kitni baar | ek baar | leaf mein, aur shayad upar bhi |
| leaves | linked nahi | order mein linked |
| range search | upar neeche chalna | leaves pe seedha chalna |

**Algorithm**

1. Us leaf tak jao jahan key jaani hai.
2. Key ko order mein rakho.
3. Leaf zyada full ho toh split karo aur right half ki pehli key upar copy karo.
4. Andar wala node zyada full ho toh split karo aur beech wali key upar bhejo.
5. Leaves ko left se right linked rakho.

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

**B+ tree se delete**

Leaf mein kam se kam ⌈(m - 1)/2⌉ keys. Inner node ki guide key record jaane ke baad bhi reh sakti hai.

**Algorithm**

1. Key wale leaf tak jao.
2. Leaf se key hatao.
3. Leaf mein keys kam hon toh sibling se udhaar lo aur parent key badlo.
4. Warna do leaves merge karo aur parent key hatao.
5. Inner nodes ko B tree jaise theek karo.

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

## Trees ka comparison

| Tree | Har node ke bachche | Balanced | Search | Kahan use |
|---|---|---|---|---|
| saada BST | 2 | nahi | worst O(n) | seekhna, random data |
| AVL | 2 | sakhti se | O(log n) | zyaada search, kam badlaav |
| red-black | 2 | dheele se | O(log n) | C++ `map` aur `set` |
| B tree | kai | haan | O(log n) | file systems |
| B+ tree | kai | haan | O(log n) | database indexes |
| heap (Chapter 10) | 2 | complete | O(n) | priority queues |

> **STL way:** `set` aur `map` keys ko balanced tree mein sorted rakhte hain, insert, find aur erase O(log n). `lower_bound` pehli woh key deta hai jo di hui se chhoti nahi.

<!-- extra -->
## Nayi problem pe kaise attack karein

Paanch step wala tareeka, practice set ke "k-va sabse chhota" pe: BST ki k-vi sabse chhoti value print karo.

1. Samjho: values BST mein hain, aur k 1 se ginta hai.
2. Examples: `50 30 70 20 40` mein doosri sabse chhoti 30.
3. Brute force: saari values array mein copy karke sort karo. O(n log n).
4. Optimize: inorder pehle se sorted order mein dekhta hai. Chalte hue gino aur k pe ruko.
5. Test: k = 1, k = n, skewed tree.

<!-- /extra -->
## Yeh kahan dikhta hai

Computer ke folders, web page ka structure, auto-complete, database indexes aur C++ ka `map`, sab trees hain.

<!-- extra -->
## Pattern cards

> **Pattern:** "folders", "hierarchy", "family" → tree.

> **Pattern:** poore tree ka sawaal → dono subtrees se poocho, phir jodo.

> **Pattern:** baar baar insert ke saath sorted order → balanced BST (`set`, `map`).

> **Pattern:** "level by level", "sabse kam depth" → queue, level order.

<!-- /extra -->
<!-- extra -->
## Edge-case checklist

- khali tree (`nullptr`)
- ek node
- skewed tree
- root delete karna
- jo value tree mein nahi
- barabar values: tay karo kahan jaayengi

<!-- /extra -->
<!-- extra -->
## Practice

Seedhi easy se medium tak jaati hai. Order mein solve karo, khaali file se, aur submit se pehle edge-case checklist chalao.

<!-- practice: ch09 -->

<!-- /extra -->