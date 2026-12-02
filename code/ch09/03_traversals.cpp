// Chapter 9: three ways to visit every node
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

void preorder(Node* root) {
    if (root == nullptr) {
        return;
    }
    cout << root->value << " ";             // node first
    preorder(root->left);
    preorder(root->right);
}

void inorder(Node* root) {
    if (root == nullptr) {
        return;
    }
    inorder(root->left);
    cout << root->value << " ";             // node in the middle
    inorder(root->right);
}

void postorder(Node* root) {
    if (root == nullptr) {
        return;
    }
    postorder(root->left);
    postorder(root->right);
    cout << root->value << " ";             // node last
}

int main() {
    Node* root = new Node{50, new Node{30, leaf(20), leaf(40)}, leaf(70)};
    preorder(root);
    cout << "\n";
    inorder(root);
    cout << "\n";
    postorder(root);
    cout << "\n";
    return 0;
}
