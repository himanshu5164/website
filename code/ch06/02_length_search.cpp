// Chapter 6: walk a list -- count its nodes and look for a value
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

int length(Node* head) {
    int count = 0;
    Node* curr = head;
    while (curr != nullptr) {
        count = count + 1;
        curr = curr->next;
    }
    return count;
}

bool contains(Node* head, int target) {
    Node* curr = head;
    while (curr != nullptr) {
        if (curr->value == target) {
            return true;
        }
        curr = curr->next;
    }
    return false;
}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, nullptr}}};
    cout << "length: " << length(head) << "\n";
    cout << "has 20: " << contains(head, 20) << "\n";
    cout << "has 99: " << contains(head, 99) << "\n";
    return 0;
}
