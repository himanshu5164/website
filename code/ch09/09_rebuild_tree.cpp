// Chapter 9: rebuild a binary tree from its preorder and inorder lists
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* left;
    Node* right;
};

Node* build(int preorder[], int& used, int inorder[], int low, int high) {
    if (low > high) {
        return nullptr;                     // no nodes in this part
    }
    int value = preorder[used];             // the next root
    used++;
    int mid = low;
    while (inorder[mid] != value) {
        mid++;                              // find it in the inorder list
    }
    Node* node = new Node{value, nullptr, nullptr};
    node->left = build(preorder, used, inorder, low, mid - 1);
    node->right = build(preorder, used, inorder, mid + 1, high);
    return node;
}

void postorder(Node* root) {
    if (root == nullptr) {
        return;
    }
    postorder(root->left);
    postorder(root->right);
    cout << root->value << " ";
}

int main() {
    int preorder[5] = {50, 30, 20, 40, 70};
    int inorder[5] = {20, 30, 40, 50, 70};
    int used = 0;
    Node* root = build(preorder, used, inorder, 0, 4);
    postorder(root);
    cout << "\n";
    return 0;
}
