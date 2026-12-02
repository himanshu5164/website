// Chapter 6: circular list, insert at the end
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* insert_end(Node* head, int value) {
    Node* fresh = new Node{value, nullptr};
    if (head == nullptr) {
        fresh->next = fresh;                // a circle of one
        return fresh;
    }
    Node* last = head;
    while (last->next != head) {
        last = last->next;
    }
    fresh->next = head;
    last->next = fresh;
    return head;                            // head stays the same
}

int main() {
    Node* head = new Node{10, nullptr};
    head->next = new Node{20, new Node{30, head}};   // back to the start

    head = insert_end(head, 40);

    Node* curr = head;
    for (int i = 0; i < 5; i++) {           // one round, plus one
        cout << curr->value << " ";
        curr = curr->next;
    }
    cout << "\n";
    return 0;
}
