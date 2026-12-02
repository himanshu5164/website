#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

int main() {
    int n;
    cin >> n;
    Node* head = nullptr;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        head = new Node{x, head};           // everyone joins at the front
    }
    for (Node* curr = head; curr != nullptr; curr = curr->next) {
        cout << curr->value << " ";
    }
    cout << "\n";
    return 0;
}
