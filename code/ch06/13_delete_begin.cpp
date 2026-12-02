// Chapter 6: delete the first node of a linked list
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* delete_begin(Node* head) {
    if (head == nullptr) {
        return nullptr;                     // nothing to delete
    }
    Node* rest = head->next;
    delete head;
    return rest;                            // the new head
}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, nullptr}}};
    head = delete_begin(head);
    for (Node* curr = head; curr != nullptr; curr = curr->next) {
        cout << curr->value << " ";
    }
    cout << "\n";
    return 0;
}
