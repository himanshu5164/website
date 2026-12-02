// Chapter 9: AVL tree -- rotate to keep the two sides level
#include <iostream>
#include <algorithm>
using namespace std;

struct Node {
    int value;
    int height;
    Node* left;
    Node* right;
};

int tall(Node* n) {
    return n == nullptr ? 0 : n->height;
}

void update(Node* n) {
    n->height = 1 + max(tall(n->left), tall(n->right));
}

Node* rotate_right(Node* n) {
    Node* up = n->left;                     // the left child moves up
    n->left = up->right;
    up->right = n;
    update(n);
    update(up);
    return up;
}

Node* rotate_left(Node* n) {
    Node* up = n->right;                    // the right child moves up
    n->right = up->left;
    up->left = n;
    update(n);
    update(up);
    return up;
}

Node* insert(Node* n, int value) {
    if (n == nullptr) {
        return new Node{value, 1, nullptr, nullptr};
    }
    if (value < n->value) {
        n->left = insert(n->left, value);
    } else {
        n->right = insert(n->right, value);
    }
    update(n);
    int balance = tall(n->left) - tall(n->right);
    if (balance > 1) {                      // too heavy on the left
        if (value > n->left->value) {
            n->left = rotate_left(n->left);
        }
        return rotate_right(n);
    }
    if (balance < -1) {                     // too heavy on the right
        if (value < n->right->value) {
            n->right = rotate_right(n->right);
        }
        return rotate_left(n);
    }
    return n;
}

int main() {
    Node* root = nullptr;
    root = insert(root, 10);
    root = insert(root, 20);
    root = insert(root, 30);
    root = insert(root, 25);
    root = insert(root, 28);
    cout << "root " << root->value << ", height " << root->height << "\n";
    return 0;
}
