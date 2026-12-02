// Chapter 9: search a binary search tree -- one side at a time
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

bool search(Node* root, int target) {
    Node* curr = root;
    while (curr != nullptr) {
        cout << "at " << curr->value << "\n";
        if (curr->value == target) {
            return true;
        }
        if (target < curr->value) {
            curr = curr->left;              // it can only be on the left
        } else {
            curr = curr->right;
        }
    }
    return false;
}

int main() {
    Node* root = new Node{50,
        new Node{30, leaf(20), leaf(40)},
        new Node{70, nullptr, leaf(80)}};
    cout << "found 40: " << search(root, 40) << "\n";
    cout << "found 60: " << search(root, 60) << "\n";
    return 0;
}
