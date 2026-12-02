// Chapter 6: insert at any position of a linked list
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* insert_at(Node* head, int pos, int value) {
    if (pos == 0) {
        return new Node{value, head};
    }
    Node* before = head;
    for (int i = 0; i < pos - 1; i++) {
        before = before->next;              // stop one node early
    }
    before->next = new Node{value, before->next};
    return head;
}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, nullptr}}};
    head = insert_at(head, 2, 25);
    for (Node* curr = head; curr != nullptr; curr = curr->next) {
        cout << curr->value << " ";
    }
    cout << "\n";
    return 0;
}
