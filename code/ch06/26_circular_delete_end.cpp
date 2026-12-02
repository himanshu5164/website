// Chapter 6: circular list, delete the last node
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* delete_end(Node* head) {
    if (head == nullptr) {
        return nullptr;                     // underflow
    }
    if (head->next == head) {
        delete head;                        // only one node
        return nullptr;
    }
    Node* before = head;
    while (before->next->next != head) {
        before = before->next;              // stop at the second last
    }
    delete before->next;
    before->next = head;                    // close the circle again
    return head;
}

int main() {
    Node* head = new Node{10, nullptr};
    head->next = new Node{20, new Node{30, head}};   // back to the start

    head = delete_end(head);

    Node* curr = head;
    for (int i = 0; i < 3; i++) {           // one round, plus one
        cout << curr->value << " ";
        curr = curr->next;
    }
    cout << "\n";
    return 0;
}
