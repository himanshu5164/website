// Chapter 7: a queue made from a linked list
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
};

void enqueue(Node*& front, Node*& rear, int value) {
    Node* fresh = new Node{value, nullptr};
    if (rear == nullptr) {
        front = fresh;                      // first value in the queue
        rear = fresh;
        return;
    }
    rear->next = fresh;                     // join at the back
    rear = fresh;
}

void dequeue(Node*& front, Node*& rear) {
    if (front == nullptr) {
        cout << "underflow\n";
        return;
    }
    Node* gone = front;                     // leave from the front
    front = front->next;
    if (front == nullptr) {
        rear = nullptr;                     // the queue is empty now
    }
    delete gone;
}

void peek(Node* front) {
    if (front == nullptr) {
        cout << "empty\n";
        return;
    }
    cout << "front is " << front->value << "\n";
}

void display(Node* front) {
    for (Node* curr = front; curr != nullptr; curr = curr->next) {
        cout << curr->value << " ";
    }
    cout << "\n";
}

int main() {
    Node* front = nullptr;
    Node* rear = nullptr;
    enqueue(front, rear, 10);
    enqueue(front, rear, 20);
    enqueue(front, rear, 30);
    display(front);
    peek(front);
    dequeue(front, rear);
    display(front);
    dequeue(front, rear);
    dequeue(front, rear);
    dequeue(front, rear);                   // one too many
    return 0;
}
