// Chapter 6: insert at the end of a linked list
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* insert_end(Node* head, int value) {
    Node* fresh = new Node{value, nullptr};
    if (head == nullptr) {
        return fresh;                       // the list was empty
    }
    Node* curr = head;
    while (curr->next != nullptr) {
        curr = curr->next;                  // walk to the last node
    }
    curr->next = fresh;
    return head;
}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, nullptr}}};
    head = insert_end(head, 40);
    for (Node* curr = head; curr != nullptr; curr = curr->next) {
        cout << curr->value << " ";
    }
    cout << "\n";
    return 0;
}
