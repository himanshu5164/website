// Chapter 9: height, number of nodes and number of leaves
#include <iostream>
#include <algorithm>
using namespace std;

struct Node {
    int value;
    Node* left;
    Node* right;
};

Node* leaf(int value) {
    return new Node{value, nullptr, nullptr};
}

int height(Node* root) {
    if (root == nullptr) {
        return -1;                          // an empty tree
    }
    return 1 + max(height(root->left), height(root->right));
}

int count_nodes(Node* root) {
    if (root == nullptr) {
        return 0;
    }
    return 1 + count_nodes(root->left) + count_nodes(root->right);
}

int count_leaves(Node* root) {
    if (root == nullptr) {
        return 0;
    }
    if (root->left == nullptr && root->right == nullptr) {
        return 1;                           // no children: a leaf
    }
    return count_leaves(root->left) + count_leaves(root->right);
}

int main() {
    Node* root = new Node{50, new Node{30, leaf(20), nullptr}, leaf(70)};
    cout << "height " << height(root) << "\n";
    cout << "nodes " << count_nodes(root) << "\n";
    cout << "leaves " << count_leaves(root) << "\n";
    return 0;
}
