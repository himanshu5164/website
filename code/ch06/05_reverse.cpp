// Chapter 6: reverse a list -- turn every arrow around, one at a time
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* reverse_list(Node* head) {
    Node* prev = nullptr;
    Node* curr = head;
    while (curr != nullptr) {
        Node* after = curr->next;           // 1. remember the rest
        curr->next = prev;                  // 2. turn the arrow
        prev = curr;                        // 3. step forward
        curr = after;
    }
    return prev;                            // the new head
}

int main() {
    Node* head = new Node{1, new Node{2, new Node{3, nullptr}}};
    head = reverse_list(head);
    Node* curr = head;
    while (curr != nullptr) {
        cout << curr->value << " ";
        curr = curr->next;
    }
    cout << "\n";
    return 0;
}
