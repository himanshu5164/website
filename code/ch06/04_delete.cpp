// Chapter 6: delete a node -- point around it, then free it
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

void print(Node* head) {
    Node* curr = head;
    while (curr != nullptr) {
        cout << curr->value << " ";
        curr = curr->next;
    }
    cout << "\n";
}

Node* remove_value(Node* head, int target) {
    if (head == nullptr) {
        return nullptr;                     // empty list
    }
    if (head->value == target) {            // the first node goes
        Node* rest = head->next;
        delete head;
        return rest;
    }
    Node* before = head;
    while (before->next != nullptr) {
        if (before->next->value == target) {
            Node* gone = before->next;
            before->next = gone->next;      // jump over it
            delete gone;                    // give its memory back
            return head;
        }
        before = before->next;
    }
    return head;                            // not found
}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, nullptr}}};
    head = remove_value(head, 20);
    print(head);
    head = remove_value(head, 10);
    print(head);
    return 0;
}
