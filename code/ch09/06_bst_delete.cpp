// Chapter 9: delete from a binary search tree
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

Node* remove_value(Node* root, int target) {
    if (root == nullptr) {
        return nullptr;
    }
    if (target < root->value) {
        root->left = remove_value(root->left, target);
    } else if (target > root->value) {
        root->right = remove_value(root->right, target);
    } else if (root->left == nullptr) {
        Node* child = root->right;          // zero or one child
        delete root;
        return child;
    } else if (root->right == nullptr) {
        Node* child = root->left;
        delete root;
        return child;
    } else {
        Node* next = root->right;           // two children
        while (next->left != nullptr) {
            next = next->left;              // smallest on the right
        }
        root->value = next->value;
        root->right = remove_value(root->right, next->value);
    }
    return root;
}

void inorder(Node* root) {
    if (root != nullptr) {
        inorder(root->left);
        cout << root->value << " ";
        inorder(root->right);
    }
}

int main() {
    Node* root = new Node{50, new Node{30, leaf(20), nullptr}, new Node{70, leaf(60), leaf(80)}};
    root = remove_value(root, 20);          // a leaf
    root = remove_value(root, 50);          // two children
    inorder(root);
    cout << "\n";
    return 0;
}
