// Chapter 9: build a binary search tree
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* left;
    Node* right;
};

Node* insert(Node* root, int value) {
    if (root == nullptr) {
        return new Node{value, nullptr, nullptr};   // an empty place
    }
    if (value < root->value) {
        root->left = insert(root->left, value);     // smaller goes left
    } else {
        root->right = insert(root->right, value);   // bigger goes right
    }
    return root;
}

int main() {
    int keys[5] = {50, 30, 70, 20, 40};
    Node* root = nullptr;
    for (int i = 0; i < 5; i++) {
        root = insert(root, keys[i]);
    }
    cout << "root " << root->value << "\n";
    cout << "left " << root->left->value << "\n";
    cout << "right " << root->right->value << "\n";
    return 0;
}
