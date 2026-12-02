#include <iostream>
#include <algorithm>
using namespace std;

struct Node {
    int value;
    Node* left;
    Node* right;
};

Node* insert(Node* root, int value) {
    if (root == nullptr) {
        return new Node{value, nullptr, nullptr};
    }
    if (value < root->value) {
        root->left = insert(root->left, value);
    } else {
        root->right = insert(root->right, value);
    }
    return root;
}

Node* read_tree(int n) {
    Node* root = nullptr;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        root = insert(root, x);
    }
    return root;
}

void leaves(Node* root) {
    if (root == nullptr) {
        return;
    }
    leaves(root->left);
    if (root->left == nullptr && root->right == nullptr) {
        cout << root->value << " ";
    }
    leaves(root->right);
}

int main() {
    int n;
    cin >> n;
    leaves(read_tree(n));
    cout << "\n";
    return 0;
}
