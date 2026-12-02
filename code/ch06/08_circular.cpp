// Chapter 6: circular linked list -- the last node points back to the first
#include <iostream>
using namespace std;

struct Node {
    int player;
    Node* next;
};

int main() {
    Node* head = new Node{1, nullptr};
    Node* second = new Node{2, nullptr};
    Node* third = new Node{3, head};        // back to the start
    head->next = second;
    second->next = third;

    Node* curr = head;
    for (int turn = 0; turn < 7; turn++) {
        cout << "player " << curr->player << "\n";
        curr = curr->next;                  // never reaches nullptr
    }
    return 0;
}
