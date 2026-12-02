// Chapter 6: doubly list, insert at the end
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* prev;                             // the node before
    Node* next;                             // the node after
};

Node* insert_end(Node* head, int value) {
    if (head == nullptr) {
        return new Node{value, nullptr, nullptr};
    }
    Node* last = head;
    while (last->next != nullptr) {
        last = last->next;                  // walk to the last node
    }
    last->next = new Node{value, last, nullptr};
    return head;
}

int main() {
    Node* head = new Node{10, nullptr, nullptr};
    head->next = new Node{20, head, nullptr};
    head->next->next = new Node{30, head->next, nullptr};

    head = insert_end(head, 40);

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
