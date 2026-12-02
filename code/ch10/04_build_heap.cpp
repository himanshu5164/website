// Chapter 10: turn any array into a heap, from the last parent upwards
#include <iostream>
using namespace std;

void sink(int a[], int n, int i) {
    while (2 * i + 1 < n) {
        int child = 2 * i + 1;
        if (child + 1 < n && a[child + 1] < a[child]) {
            child++;                        // pick the smaller child
        }
        if (a[i] <= a[child]) {
            return;
        }
        swap(a[i], a[child]);
        i = child;
    }
}

int main() {
    int a[6] = {9, 7, 8, 3, 2, 1};
    for (int i = 6 / 2 - 1; i >= 0; i--) {
        sink(a, 6, i);                      // a min-heap this time
    }
    for (int i = 0; i < 6; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
