// Chapter 6: doubly list, insert at any position (1 or more)
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* prev;                             // the node before
    Node* next;                             // the node after
};

void insert_at(Node* head, int pos, int value) {
    Node* before = head;
    for (int i = 0; i < pos - 1; i++) {
        before = before->next;              // stop one node early
    }
    Node* fresh = new Node{value, before, before->next};
    if (before->next != nullptr) {
        before->next->prev = fresh;         // the node after looks back
    }
    before->next = fresh;
}

int main() {
    Node* head = new Node{10, nullptr, nullptr};
    head->next = new Node{20, head, nullptr};
    head->next->next = new Node{30, head->next, nullptr};

    insert_at(head, 2, 25);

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
