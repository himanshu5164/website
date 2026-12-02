// Chapter 6: insert at the beginning of a linked list
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* insert_begin(Node* head, int value) {
    Node* fresh = new Node{value, head};    // points at the old first node
    return fresh;                           // the new head
}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, nullptr}}};
    head = insert_begin(head, 5);
    for (Node* curr = head; curr != nullptr; curr = curr->next) {
        cout << curr->value << " ";
    }
    cout << "\n";
    return 0;
}
