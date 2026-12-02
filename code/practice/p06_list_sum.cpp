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
    int n;
    cin >> n;
    long long sum = 0;
    for (Node* curr = read_list(n); curr != nullptr; curr = curr->next) {
        sum = sum + curr->value;
    }
    cout << sum << "\n";
    return 0;
}
