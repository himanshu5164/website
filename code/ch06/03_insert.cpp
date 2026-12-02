// Chapter 6: insert a node -- change two arrows, move nothing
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

Node* push_front(Node* head, int value) {
    Node* fresh = new Node{value, head};    // points at the old first node
    return fresh;                           // the new first node
}

void insert_after(Node* spot, int value) {
    Node* fresh = new Node{value, spot->next};  // 1. new node takes the arrow
    spot->next = fresh;                         // 2. spot points at the new node
}

int main() {
    Node* head = new Node{20, new Node{40, nullptr}};
    print(head);
    head = push_front(head, 10);
    print(head);
    insert_after(head->next, 30);
    print(head);
    return 0;
}
