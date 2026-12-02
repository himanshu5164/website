// Chapter 6: delete at any position of a linked list
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* delete_at(Node* head, int pos) {
    if (pos == 0) {
        Node* rest = head->next;
        delete head;
        return rest;
    }
    Node* before = head;
    for (int i = 0; i < pos - 1; i++) {
        before = before->next;              // stop one node early
    }
    Node* gone = before->next;
    before->next = gone->next;
    delete gone;
    return head;
}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, nullptr}}};
    head = delete_at(head, 1);
    for (Node* curr = head; curr != nullptr; curr = curr->next) {
        cout << curr->value << " ";
    }
    cout << "\n";
    return 0;
}
