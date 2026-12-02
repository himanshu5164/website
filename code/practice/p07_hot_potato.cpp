#include <iostream>
#include <string>
using namespace std;

int q[2000005];

int main() {
    int n, k;
    cin >> n >> k;
    int front = 0;
    int rear = 0;
    for (int i = 1; i <= n; i++) {
        q[rear++] = i;
    }
    while (rear - front > 1) {
        for (int pass = 1; pass < k; pass++) {
            q[rear++] = q[front++];         // go to the back
        }
        front++;                            // this one is out
    }
    cout << q[front] << "\n";
    return 0;
}
