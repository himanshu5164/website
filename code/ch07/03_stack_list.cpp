// Chapter 7: a stack made from a linked list -- no fixed size
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* push(Node* top, int value) {
    return new Node{value, top};            // the new node is the top
}

Node* pop(Node* top) {
    Node* below = top->next;
    delete top;
    return below;
}

int main() {
    Node* top = nullptr;                    // empty stack
    top = push(top, 10);
    top = push(top, 20);
    top = push(top, 30);
    while (top != nullptr) {
        cout << top->value << " ";
        top = pop(top);
    }
    cout << "\n";
    return 0;
}
