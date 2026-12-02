// Chapter 6: circular list, delete at any position (1 or more)
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

void delete_at(Node* head, int pos) {
    Node* before = head;
    for (int i = 0; i < pos - 1; i++) {
        before = before->next;              // stop one node early
    }
    Node* gone = before->next;
    before->next = gone->next;
    delete gone;
}

int main() {
    Node* head = new Node{10, nullptr};
    head->next = new Node{20, new Node{30, head}};   // back to the start

    delete_at(head, 1);

    Node* curr = head;
    for (int i = 0; i < 3; i++) {           // one round, plus one
        cout << curr->value << " ";
        curr = curr->next;
    }
    cout << "\n";
    return 0;
}
