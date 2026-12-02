// Chapter 6: doubly list, insert at the beginning
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* prev;                             // the node before
    Node* next;                             // the node after
};

Node* insert_begin(Node* head, int value) {
    Node* fresh = new Node{value, nullptr, head};
    if (head != nullptr) {
        head->prev = fresh;                 // old first looks back
    }
    return fresh;                           // the new head
}

int main() {
    Node* head = new Node{10, nullptr, nullptr};
    head->next = new Node{20, head, nullptr};
    head->next->next = new Node{30, head->next, nullptr};

    head = insert_begin(head, 5);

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
