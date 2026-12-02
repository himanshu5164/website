// Chapter 6: a playlist as a linked list -- every song knows the next one
#include <iostream>
#include <string>
using namespace std;

struct Node {
    string song;
    Node* next;                             // address of the next node
};

int main() {
    Node* third = new Node{"Levitating", nullptr};
    Node* second = new Node{"Believer", third};
    Node* head = new Node{"Kesariya", second};

    Node* curr = head;                      // start at the first song
    while (curr != nullptr) {
        cout << curr->song << "\n";
        curr = curr->next;                  // follow the arrow
    }
    return 0;
}
