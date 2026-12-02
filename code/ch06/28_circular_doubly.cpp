// Chapter 6: circular doubly linked list -- a circle in both directions
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* prev;
    Node* next;
};

Node* insert_end(Node* head, int value) {
    Node* fresh = new Node{value, nullptr, nullptr};
    if (head == nullptr) {
        fresh->prev = fresh;
        fresh->next = fresh;                // a circle of one
        return fresh;
    }
    Node* last = head->prev;                // no walking needed
    fresh->prev = last;
    fresh->next = head;
    last->next = fresh;
    head->prev = fresh;
    return head;
}

int main() {
    Node* head = nullptr;
    head = insert_end(head, 10);
    head = insert_end(head, 20);
    head = insert_end(head, 30);

    Node* curr = head;
    for (int i = 0; i < 4; i++) {
        cout << curr->value << " ";         // forwards
        curr = curr->next;
    }
    cout << "\n";
    curr = head->prev;
    for (int i = 0; i < 4; i++) {
        cout << curr->value << " ";         // backwards
        curr = curr->prev;
    }
    cout << "\n";
    return 0;
}
