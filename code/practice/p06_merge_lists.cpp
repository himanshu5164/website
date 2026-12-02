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

Node* merge_lists(Node* a, Node* b) {
    Node* start = new Node{0, nullptr};     // a dummy node in front of the answer
    Node* tail = start;
    while (a != nullptr && b != nullptr) {
        if (a->value <= b->value) {
            tail->next = a;
            a = a->next;
        } else {
            tail->next = b;
            b = b->next;
        }
        tail = tail->next;
    }
    tail->next = (a != nullptr) ? a : b;    // hang the rest
    Node* head = start->next;
    delete start;
    return head;
}

int main() {
    int n, m;
    cin >> n >> m;
    Node* a = read_list(n);
    Node* b = read_list(m);
    print(merge_lists(a, b));
    return 0;
}
