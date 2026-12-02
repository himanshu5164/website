// Chapter 14: the ready-made stack and queue
#include <iostream>
#include <queue>
#include <stack>
using namespace std;

int main() {
    stack<int> plates;
    queue<int> tickets;
    for (int x = 1; x <= 3; x++) {
        plates.push(x);
        tickets.push(x);
    }
    cout << "stack gives " << plates.top() << "\n";
    cout << "queue gives " << tickets.front() << "\n";
    plates.pop();
    tickets.pop();
    cout << "next " << plates.top() << " and " << tickets.front() << "\n";
    return 0;
}
