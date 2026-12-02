// Chapter 6: doubly list, delete the last node
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* prev;                             // the node before
    Node* next;                             // the node after
};

Node* delete_end(Node* head) {
    if (head == nullptr) {
        return nullptr;                     // underflow
    }
    if (head->next == nullptr) {
        delete head;                        // only one node
        return nullptr;
    }
    Node* last = head;
    while (last->next != nullptr) {
        last = last->next;
    }
    last->prev->next = nullptr;             // no walking back needed
    delete last;
    return head;
}

int main() {
    Node* head = new Node{10, nullptr, nullptr};
    head->next = new Node{20, head, nullptr};
    head->next->next = new Node{30, head->next, nullptr};

    head = delete_end(head);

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
