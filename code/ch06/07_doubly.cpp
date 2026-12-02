// Chapter 6: doubly linked list -- every node knows the next and the previous one
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* prev;                             // the node before
    Node* next;                             // the node after
};

int main() {
    Node* first = new Node{10, nullptr, nullptr};
    Node* middle = new Node{20, first, nullptr};
    first->next = middle;
    Node* last = new Node{30, middle, nullptr};
    middle->next = last;

    for (Node* curr = last; curr != nullptr; curr = curr->prev) {
        cout << curr->value << " ";         // walk backwards
    }
    cout << "\n";

    middle->prev->next = middle->next;      // 1. skip it going forward
    middle->next->prev = middle->prev;      // 2. skip it going back
    delete middle;

    for (Node* curr = first; curr != nullptr; curr = curr->next) {
        cout << curr->value << " ";
    }
    cout << "\n";
    return 0;
}
