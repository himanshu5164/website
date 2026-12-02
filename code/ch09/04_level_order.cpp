// Chapter 9: level by level, using a queue
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* left;
    Node* right;
};

Node* leaf(int value) {
    return new Node{value, nullptr, nullptr};
}

int main() {
    Node* root = new Node{50,
        new Node{30, leaf(20), leaf(40)},
        new Node{70, nullptr, leaf(80)}};
    Node* q[8] = {nullptr};
    int front = 0;
    int rear = 0;
    q[rear++] = root;                       // start with the root
    while (front < rear) {
        Node* curr = q[front++];
        cout << curr->value << " ";
        if (curr->left != nullptr) {
            q[rear++] = curr->left;         // children wait their turn
        }
        if (curr->right != nullptr) {
            q[rear++] = curr->right;
        }
    }
    cout << "\n";
    return 0;
}
