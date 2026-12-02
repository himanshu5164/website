#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

Node* read_list(int n) {
    Node* head = nullptr;
    Node* tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        Node* fresh = new Node{x, nullptr};
        if (head == nullptr) {
            head = fresh;
        } else {
            tail->next = fresh;             // hang it after the last node
        }
        tail = fresh;
    }
    return head;
}

int main() {
    int n, k;
    cin >> n >> k;
    int count = 0;
    for (Node* curr = read_list(n); curr != nullptr; curr = curr->next) {
        if (curr->value == k) {
            count++;
        }
    }
    cout << count << "\n";
    return 0;
}
