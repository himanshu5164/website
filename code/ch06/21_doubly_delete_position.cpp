// Chapter 6: doubly list, delete at any position (1 or more)
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* prev;                             // the node before
    Node* next;                             // the node after
};

void delete_at(Node* head, int pos) {
    Node* gone = head;
    for (int i = 0; i < pos; i++) {
        gone = gone->next;                  // go to the node itself
    }
    gone->prev->next = gone->next;          // skip it going forward
    if (gone->next != nullptr) {
        gone->next->prev = gone->prev;      // skip it going back
    }
    delete gone;
}

int main() {
    Node* head = new Node{10, nullptr, nullptr};
    head->next = new Node{20, head, nullptr};
    head->next->next = new Node{30, head->next, nullptr};

    delete_at(head, 1);

    Node* tail = nullptr;
    for (Node* curr = head; curr != nullptr; curr = curr->next) {
        cout << curr->value << " ";         // forwards
        tail = curr;
    }
    cout << "\n";
    for (Node* curr = tail; curr != nullptr; curr = curr->prev) {
        cout << curr->value << " ";         // backwards: checks prev
    }
    cout << "\n";
    return 0;
}
