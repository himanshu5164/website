// Chapter 6: circular list, insert at any position (1 or more)
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

void insert_at(Node* head, int pos, int value) {
    Node* before = head;
    for (int i = 0; i < pos - 1; i++) {
        before = before->next;              // stop one node early
    }
    before->next = new Node{value, before->next};
}

int main() {
    Node* head = new Node{10, nullptr};
    head->next = new Node{20, new Node{30, head}};   // back to the start

    insert_at(head, 2, 25);

    Node* curr = head;
    for (int i = 0; i < 5; i++) {           // one round, plus one
        cout << curr->value << " ";
        curr = curr->next;
    }
    cout << "\n";
    return 0;
}
