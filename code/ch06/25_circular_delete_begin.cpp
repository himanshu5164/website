// Chapter 6: circular list, delete the first node
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* delete_begin(Node* head) {
    if (head == nullptr) {
        return nullptr;                     // underflow
    }
    if (head->next == head) {
        delete head;                        // only one node
        return nullptr;
    }
    Node* last = head;
    while (last->next != head) {
        last = last->next;
    }
    Node* rest = head->next;
    last->next = rest;                      // close the circle again
    delete head;
    return rest;
}

int main() {
    Node* head = new Node{10, nullptr};
    head->next = new Node{20, new Node{30, head}};   // back to the start

    head = delete_begin(head);

    Node* curr = head;
    for (int i = 0; i < 3; i++) {           // one round, plus one
        cout << curr->value << " ";
        curr = curr->next;
    }
    cout << "\n";
    return 0;
}
