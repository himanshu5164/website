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

void walk(Node* root, int& left_to_skip, int& answer) {
    if (root == nullptr || left_to_skip == 0) {
        return;
    }
    walk(root->left, left_to_skip, answer);
    if (left_to_skip > 0) {
        left_to_skip--;
        if (left_to_skip == 0) {
            answer = root->value;
        }
    }
    walk(root->right, left_to_skip, answer);
}

int main() {
    int n, k;
    cin >> n >> k;
    int answer = 0;
    walk(read_tree(n), k, answer);
    cout << answer << "\n";
    return 0;
}
