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
    int n, a, b;
    cin >> n >> a >> b;
    Node* curr = read_tree(n);
    while (curr != nullptr) {
        if (a < curr->value && b < curr->value) {
            curr = curr->left;
        } else if (a > curr->value && b > curr->value) {
            curr = curr->right;
        } else {
            break;                          // the paths split here
        }
    }
    cout << curr->value << "\n";
    return 0;
}
