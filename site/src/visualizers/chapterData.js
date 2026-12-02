// Frames for the stories and scroll scenes drawn by Frames.jsx.
const s = (en, hinglish) => ({ en, hinglish });
// line: the code line this step runs (a story whose steps give one shows its code from the start)
const step = (items, lit, en, hinglish, line) => ({ items, lit, say: s(en, hinglish), ...(line === undefined ? {} : { line }) });
const row = (items, lit, en, hinglish) => ({ items, lit, note: s(en, hinglish) });

// a row that is a picture of a tree: [text, left, right] arrays; lit names the highlighted values
const treeRow = (tree, lit, en, hinglish) => ({ tree, lit, note: s(en, hinglish) });

export const FRAME_STORIES = {
  ch14: {
    code: '#include <vector>\n#include <algorithm>\nsort(v.begin(), v.end());',
    steps: [
      step(['toolbox'], [0], 'C++ comes with a toolbox.', 'C++ ke saath ek toolbox aata hai.'),
      step(['vector', 'set', 'map'], [0, 1, 2], 'Containers hold your values.', 'Containers tumhari values rakhte hain.'),
      step(['sort', 'count', 'find'], [0, 1, 2], 'Algorithms work on them.', 'Algorithms un pe kaam karte hain.'),
      step(['begin', '…', 'end'], [0, 2], 'Iterators mark where to start and stop.', 'Iterators batate hain kahan se kahan tak.'),
      step(['vector', 'sort', 'begin'], [0, 1, 2], 'Pick the right tool and write less code.', 'Sahi tool chuno aur kam code likho.'),
    ],
  },
  ch13: {
    code: 'if (memo[n] != -1) return memo[n];   // remember',
    steps: [
      step(['1+1+1+1+1'], [0], 'Someone asks: what is 1+1+1+1+1?', 'Koi poochta hai: 1+1+1+1+1 kitna?'),
      step(['1+1+1+1+1', '= 5'], [1], 'You count and say 5.', 'Tum gin ke 5 kehte ho.'),
      step(['5', '+1'], [1], 'They add one more +1.', 'Woh ek aur +1 jodta hai.'),
      step(['5', '+1', '= 6'], [2], 'You say 6 at once: you remembered 5.', 'Tum turant 6 kehte ho: 5 yaad tha.'),
      step(['5', '+1', '= 6'], [0], 'Saving answers is dynamic programming.', 'Answers bachana dynamic programming hai.'),
    ],
  },
  ch12: {
    code: 'take = amount / coin;\namount = amount % coin;',
    steps: [
      step(['₹786'], [0], 'The shopkeeper owes ₹786.', 'Dukandaar ko ₹786 dene hain.'),
      step(['500', '₹286'], [0], 'Biggest note that fits: 500.', 'Sabse bada fit note: 500.'),
      step(['500', '100', '100', '₹86'], [1, 2], 'Then two notes of 100.', 'Phir 100 ke do note.'),
      step(['500', '100', '100', '50', '20', '10', '5', '1'], [3, 4, 5, 6, 7], 'Then 50, 20, 10, 5 and 1.', 'Phir 50, 20, 10, 5 aur 1.'),
      step(['500', '100', '100', '50', '20', '10', '5', '1'], [], 'Eight pieces. Taking the best choice each time is greedy.', 'Aath pieces. Har baar best choice lena greedy hai.'),
    ],
  },
  ch11: {
    code: 'int road[4][4] = {{0}};\nroad[home][college] = 1;\nroad[college][home] = 1;',
    steps: [
      step(['Home'], [0], 'A map starts with places.', 'Map jagahon se shuru hota hai.'),
      step(['Home', 'Market', 'College'], [1, 2], 'Add more places: these are vertices.', 'Aur jagahein jodo: yeh vertices hain.'),
      step(['Home', 'Market', 'College'], [0, 1], 'A road joins Home and Market: an edge.', 'Ek road Home aur Market jodti hai: edge.'),
      step(['Home', 'Market', 'College'], [1, 2], 'Another joins Market and College.', 'Doosri Market aur College jodti hai.'),
      step(['Home', 'Market', 'College'], [0, 2], 'Can you get from Home to College? A graph search answers.', 'Home se College pahunch sakte ho? Graph search batati hai.'),
    ],
  },
  ch10: {
    code: 'priority_queue<int> desk;\ndesk.push(urgency);\ndesk.top();   // most urgent',
    steps: [
      step(['3'], [0], 'A patient with urgency 3 arrives.', 'Urgency 3 wala patient aata hai.'),
      step(['3', '1'], [0], 'Urgency 1 arrives. 3 stays on top.', 'Urgency 1 aata hai. 3 top pe rehta hai.'),
      step(['9', '1', '3'], [0], 'Urgency 9 arrives and jumps to the top.', 'Urgency 9 aata hai aur top pe pahunch jaata hai.'),
      step(['3', '1'], [0], 'The doctor takes 9. Now 3 is the most urgent.', 'Doctor 9 ko leta hai. Ab 3 sabse urgent.'),
      step(['3', '1'], [0], 'A heap always keeps the best one on top.', 'Heap hamesha sabse zaroori ko top pe rakhta hai.'),
    ],
  },
  ch09: {
    code: 'struct Node {\n    int value;\n    Node* left;\n    Node* right;\n};',
    steps: [
      step(['C:'], [0], 'Your computer starts with one top folder.', 'Computer ek upar wale folder se shuru hota hai.'),
      step(['C:', 'Photos', 'Study'], [1, 2], 'It holds two folders: its children.', 'Isme do folders hain: iske bachche.'),
      step(['C:', 'Photos', 'Study', 'DSA'], [3], 'Study holds another folder. The tree grows downwards.', 'Study ke andar ek aur folder. Tree neeche badhta hai.'),
      step(['C:', 'Photos', 'Study', 'DSA'], [1, 3], 'Folders with nothing inside are leaves.', 'Jin folders mein kuch nahi, woh leaves hain.'),
      step(['C:', 'Photos', 'Study', 'DSA'], [0], 'In C++ each node points to its children.', 'C++ mein har node apne bachchon ko point karta hai.'),
    ],
  },
  ch08: {
    code: 'unordered_map<string, string> phone;\nphone["Asha"] = "98xxx";\ncout << phone["Asha"];',
    steps: [
      step(['0', '1', '2', '3'], [], 'Your phone has boxes for contacts.', 'Phone mein contacts ke dabbe hain.'),
      step(['0', '1', 'Asha', '3'], [2], 'The name Asha is turned into box 2.', 'Naam Asha dabba 2 ban jaata hai.'),
      step(['Ravi', '1', 'Asha', '3'], [0], 'Ravi is turned into box 0.', 'Ravi dabba 0 ban jaata hai.'),
      step(['Ravi', '1', 'Asha', '3'], [2], 'Search Asha: work out box 2 and look only there.', 'Asha dhoondho: dabba 2 nikalo aur sirf wahin dekho.'),
      step(['Ravi', '1', 'Asha', '3'], [2], 'That is hashing: go straight to the box.', 'Yahi hashing hai: seedha dabbe pe jao.'),
    ],
  },
  // the search story: a shelf of books, checked one by one
  ch02search: {
    code: 'for (int i = 0; i < n; i++) {\n    if (shelf[i] == want) return i;\n}\nreturn -1;   // not on the shelf',
    steps: [
      step(['Maths', 'Physics', 'C++', 'DSA'], [], 'You want the book DSA. Start at the first place on the shelf.', 'Tumhe DSA wali book chahiye. Shelf ke pehle sthaan se shuru karo.', 0),
      step(['Maths', 'Physics', 'C++', 'DSA'], [0], 'Is it Maths? No. Move to the next.', 'Kya yeh Maths hai? Nahi. Agle pe jao.', 1),
      step(['Maths', 'Physics', 'C++', 'DSA'], [1], 'Is it Physics? No. Move to the next.', 'Kya yeh Physics hai? Nahi. Agle pe jao.', 1),
      step(['Maths', 'Physics', 'C++', 'DSA'], [2], 'Is it C++? No. Move to the next.', 'Kya yeh C++ hai? Nahi. Agle pe jao.', 1),
      step(['Maths', 'Physics', 'C++', 'DSA'], [3], 'DSA: found at place 3. Return 3 and stop.', 'DSA: place 3 pe mili. 3 lautao aur ruko.', 1),
      step(['Maths', 'Physics', 'C++', 'DSA'], [], 'Had the book been missing, you would reach the end and return -1.', 'Book na hoti toh end tak pahunch ke -1 lautate.', 3),
    ],
  },
  // the stack story draws the pages as a pile: the newest sits on top
  ch07: {
    shape: 'stack',
    code: 'push("home");\npush("search");\npush("video");\npop();   // Back button',
    steps: [
      step(['home'], [0], 'You open the home page.', 'Tum home page kholte ho.', 0),
      step(['home', 'search'], [1], 'You search. The new page goes on top.', 'Tum search karte ho. Naya page upar aata hai.', 1),
      step(['home', 'search', 'video'], [2], 'You open a video. It is on top now.', 'Tum video kholte ho. Ab woh upar hai.', 2),
      step(['home', 'search'], [1], 'Back: the newest page comes off first.', 'Back: sabse naya page pehle hatta hai.', 3),
      step(['home', 'search'], [1], 'That is a stack: last in, first out.', 'Yahi stack hai: last in, first out.', 3),
    ],
  },
  // the queue story draws the ticket line from left (front) to right (back)
  ch07queue: {
    shape: 'queue',
    code: 'enqueue("Asha");\nenqueue("Ravi");\nenqueue("Meena");\ndequeue();   // Asha is served',
    steps: [
      step(['Asha'], [0], 'Asha reaches the ticket counter first.', 'Asha sabse pehle ticket counter pe aati hai.', 0),
      step(['Asha', 'Ravi'], [1], 'Ravi joins at the back of the line.', 'Ravi line ke peeche judta hai.', 1),
      step(['Asha', 'Ravi', 'Meena'], [2], 'Meena joins behind Ravi.', 'Meena Ravi ke peeche judti hai.', 2),
      step(['Ravi', 'Meena'], [0], 'The counter serves the front: Asha leaves first.', 'Counter front ko serve karta hai: Asha pehle jaati hai.', 3),
      step(['Ravi', 'Meena'], [0], 'That is a queue: first in, first out.', 'Yahi queue hai: first in, first out.', 3),
    ],
  },
};

export const FRAME_SCENES = {
  'stairs-table': {
    title: s('Ways to climb stairs', 'Seedhi chadhne ke tareeke'),
    cap: s('Each new box adds the two boxes before it. Box 0 is on the left.', 'Har naya dabba pehle ke do dabbon ka jod hai. Dabba 0 left mein hai.'),
    rows: [
      row(['1', '1'], [0, 1], 'base cases', 'base cases'),
      row(['1', '1', '2'], [2], '1 + 1', '1 + 1'),
      row(['1', '1', '2', '3'], [3], '1 + 2', '1 + 2'),
      row(['1', '1', '2', '3', '5'], [4], '2 + 3', '2 + 3'),
      row(['1', '1', '2', '3', '5', '8'], [5], '3 + 5', '3 + 5'),
    ],
  },
  'meetings': {
    title: s('Earliest finish first', 'Pehle khatam wali pehle'),
    cap: s('Meetings are sorted by finish time. Take each one that starts after the room is free.', 'Meetings finish time se sorted hain. Har woh lo jo room khali hone ke baad shuru ho.'),
    rows: [
      row(['1-2'], [0], 'take: room free', 'lo: room khali'),
      row(['1-2', '3-4'], [1], 'take: starts after 2', 'lo: 2 ke baad'),
      row(['1-2', '3-4', '0-6'], [], 'skip 0-6: overlaps', '0-6 chhodo: takrati hai'),
      row(['1-2', '3-4', '5-7'], [2], 'take 5-7', '5-7 lo'),
      row(['1-2', '3-4', '5-7', '8-9'], [3], 'take 8-9: four meetings', '8-9 lo: chaar meetings'),
    ],
  },
  'dijkstra': {
    title: s('Distances from city 0', 'City 0 se distances'),
    cap: s('Roads: 0-1 is 4, 0-2 is 1, 2-1 is 2, 1-3 is 5, 2-3 is 8. The boxes show the best distance to cities 0, 1, 2, 3.', 'Roads: 0-1 4, 0-2 1, 2-1 2, 1-3 5, 2-3 8. Dabbe cities 0, 1, 2, 3 tak ki best distance dikhate hain.'),
    rows: [
      row(['0', '∞', '∞', '∞'], [0], 'only the start is known', 'sirf start pata hai'),
      row(['0', '4', '1', '∞'], [0], 'finish city 0: update 1 and 2', 'city 0 poori: 1 aur 2 update'),
      row(['0', '3', '1', '9'], [2], 'finish city 2: 1 becomes 3', 'city 2 poori: 1 ab 3'),
      row(['0', '3', '1', '8'], [1], 'finish city 1: 3 becomes 8', 'city 1 poori: 3 ab 8'),
      row(['0', '3', '1', '8'], [3], 'finish city 3: done', 'city 3 poori: ho gaya'),
    ],
  },
  'sift-up': {
    heap: true, // each row is a heap array, drawn as an array and as a tree
    title: s('50 climbs to the top', '50 top tak chadhta hai'),
    cap: s('Add at the end, then swap with the parent while the parent is smaller.', 'End mein jodo, phir parent chhota ho tab tak swap karo.'),
    rows: [
      row(['40', '20', '10'], [], 'a max-heap', 'max-heap'),
      row(['40', '20', '10', '50'], [3], 'add 50 at the end', '50 end mein jodo'),
      row(['40', '50', '10', '20'], [1], 'parent 20 is smaller: swap', 'parent 20 chhota: swap'),
      row(['50', '40', '10', '20'], [0], 'parent 40 is smaller: swap', 'parent 40 chhota: swap'),
    ],
  },
  'rotation': {
    title: s('A left rotation', 'Left rotation'),
    cap: s('The middle value moves up. The order left to right never changes.', 'Beech wali value upar aati hai. Left se right order kabhi nahi badalta.'),
    rows: [
      treeRow(['10', null, null], ['10'], 'root 10', 'root 10'),
      treeRow(['10', null, ['20', null, null]], ['20'], '20 hangs on its right', '20 uske right latakta hai'),
      treeRow(['10', null, ['20', null, ['30', null, null]]], ['30'], '30 goes right again: too heavy', '30 phir right: zyaada bhaari'),
      treeRow(['10', null, ['20', null, ['30', null, null]]], ['20'], 'rotate: 20 becomes the root', 'rotate: 20 root ban jaata hai'),
      treeRow(['20', ['10', null, null], ['30', null, null]], ['20'], '10 on the left, 30 on the right', '10 left mein, 30 right mein'),
    ],
  },
  'probing': {
    title: s('Linear probing with 7 boxes', '7 dabbon mein linear probing'),
    cap: s('Each key starts at key % 7 and moves right until it finds an empty box.', 'Har key key % 7 se shuru karti hai aur khali dabba milne tak right jaati hai.'),
    rows: [
      row(['-', '50', '-', '-', '-', '-', '-'], [1], '50 goes to box 1', '50 dabba 1 mein'),
      row(['700', '50', '-', '-', '-', '-', '-'], [0], '700 goes to box 0', '700 dabba 0 mein'),
      row(['700', '50', '-', '-', '-', '-', '76'], [6], '76 goes to box 6', '76 dabba 6 mein'),
      row(['700', '50', '85', '-', '-', '-', '76'], [2], '85 wants box 1, takes 2', '85 ko dabba 1 chahiye, 2 leti hai'),
      row(['700', '50', '85', '92', '-', '-', '76'], [3], '92 wants box 1, takes 3', '92 ko dabba 1 chahiye, 3 leti hai'),
    ],
  },
  'postfix-eval': {
    title: s('A stack works out 2 3 * 4 +', 'Stack 2 3 * 4 + nikalta hai'),
    cap: s('Numbers wait on the stack. An operator takes the top two and puts the answer back.', 'Numbers stack pe intezaar karte hain. Operator top ke do leta hai aur answer wapas rakhta hai.'),
    rows: [
      row(['2'], [0], 'read 2: push', '2 padha: push'),
      row(['2', '3'], [1], 'read 3: push', '3 padha: push'),
      row(['6'], [0], 'read *: 2 × 3', '* padha: 2 × 3'),
      row(['6', '4'], [1], 'read 4: push', '4 padha: push'),
      row(['10'], [0], 'read +: answer', '+ padha: answer'),
    ],
  },
};
