// Chapter 6: delete the last node of a linked list
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* delete_end(Node* head) {
    if (head == nullptr) {
        return nullptr;
    }
    if (head->next == nullptr) {
        delete head;                        // only one node
        return nullptr;
    }
    Node* before = head;
    while (before->next->next != nullptr) {
        before = before->next;              // stop at the second last
    }
    Node* last = before->next;
    before->next = nullptr;
    delete last;
    return head;
}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, nullptr}}};
    head = delete_end(head);
    for (Node* curr = head; curr != nullptr; curr = curr->next) {
        cout << curr->value << " ";
    }
    cout << "\n";
    return 0;
}
