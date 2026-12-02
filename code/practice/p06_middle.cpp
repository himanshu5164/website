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
    Node* head = read_list(n);
    Node* slow = head;
    Node* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;                  // one step
        fast = fast->next->next;            // two steps
    }
    cout << slow->value << "\n";
    return 0;
}
