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

int main() {
    int n, k;
    cin >> n >> k;
    Node* curr = read_tree(n);
    int depth = 0;
    while (curr != nullptr && curr->value != k) {
        curr = k < curr->value ? curr->left : curr->right;
        depth++;
    }
    cout << (curr == nullptr ? -1 : depth) << "\n";
    return 0;
}
