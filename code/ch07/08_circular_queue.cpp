// Chapter 7: circular queue -- reuse the boxes that became free
#include <iostream>
using namespace std;

void enqueue(int q[], int cap, int front, int& count, int x) {
    if (count == cap) {
        cout << "full\n";                   // no free box
        return;
    }
    int rear = (front + count) % cap;       // wraps round to box 0
    q[rear] = x;
    count++;
}

int dequeue(int q[], int cap, int& front, int& count) {
    int x = q[front];
    front = (front + 1) % cap;
    count--;
    return x;
}

int main() {
    int q[3] = {0};
    int front = 0;
    int count = 0;
    for (int x = 1; x <= 4; x++) {
        enqueue(q, 3, front, count, x);     // 4 does not fit
    }
    cout << "out " << dequeue(q, 3, front, count) << "\n";
    enqueue(q, 3, front, count, 5);         // goes into box 0
    while (count > 0) {
        cout << "out " << dequeue(q, 3, front, count) << "\n";
    }
    return 0;
}
