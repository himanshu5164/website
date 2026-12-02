// Chapter 7: queue overflow and underflow in a simple array queue
#include <iostream>
using namespace std;

const int SIZE = 3;

void enqueue(int q[], int& rear, int value) {
    if (rear == SIZE - 1) {
        cout << "overflow: " << value << " not added\n";
        return;
    }
    rear++;
    q[rear] = value;
}

void dequeue(int q[], int& front, int rear) {
    if (front > rear) {
        cout << "underflow\n";
        return;
    }
    cout << "removed " << q[front] << "\n";
    front++;
}

int main() {
    int q[SIZE] = {0};
    int front = 0;
    int rear = -1;                          // empty when front > rear
    enqueue(q, rear, 10);
    enqueue(q, rear, 20);
    enqueue(q, rear, 30);
    enqueue(q, rear, 40);                   // one too many
    dequeue(q, front, rear);
    dequeue(q, front, rear);
    dequeue(q, front, rear);
    dequeue(q, front, rear);                // nothing left
    return 0;
}
