// Chapter 8: chaining -- every box holds a linked list
#include <iostream>
using namespace std;

struct Node {
    int key;
    Node* next;
};

void insert(Node* table[], int key) {
    int i = key % 5;
    table[i] = new Node{key, table[i]};     // add at the front of box i
}

bool contains(Node* table[], int key) {
    Node* curr = table[key % 5];            // only one box to search
    while (curr != nullptr) {
        if (curr->key == key) {
            return true;
        }
        curr = curr->next;
    }
    return false;
}

int main() {
    Node* table[5] = {nullptr, nullptr, nullptr, nullptr, nullptr};
    insert(table, 12);
    insert(table, 7);
    insert(table, 25);
    insert(table, 3);
    insert(table, 18);
    cout << "has 7: " << contains(table, 7) << "\n";
    cout << "has 8: " << contains(table, 8) << "\n";
    return 0;
}
