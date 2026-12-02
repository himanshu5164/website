#include <iostream>
#include <string>
using namespace std;

int q[100005];

int main() {
    int m;
    cin >> m;
    int front = 0;
    int rear = 0;
    for (int i = 0; i < m; i++) {
        int type;
        cin >> type;
        if (type == 1) {
            int x;
            cin >> x;
            q[rear++] = x;
        } else if (front == rear) {
            cout << "empty\n";
        } else {
            cout << q[front++] << "\n";
        }
    }
    return 0;
}
