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

void print(Node* head) {
    Node* curr = head;
    while (curr != nullptr) {
        cout << curr->value << " ";
        curr = curr->next;
    }
    cout << "\n";
}

int main() {
    int n, k;
    cin >> n >> k;
    Node* head = read_list(n);
    while (head != nullptr && head->value == k) {
        Node* gone = head;
        head = head->next;
        delete gone;
    }
    Node* before = head;
    while (before != nullptr && before->next != nullptr) {
        if (before->next->value == k) {
            Node* gone = before->next;
            before->next = gone->next;
            delete gone;
        } else {
            before = before->next;
        }
    }
    if (head == nullptr) {
        cout << "empty\n";
    } else {
        print(head);
    }
    return 0;
}
