// Chapter 5: heap sort -- keep the biggest value on top, move it to the end
#include <iostream>
using namespace std;

void sift_down(int a[], int n, int i) {
    while (2 * i + 1 < n) {                 // while i has a child
        int child = 2 * i + 1;              // left child
        if (child + 1 < n && a[child + 1] > a[child]) {
            child = child + 1;              // the right child is bigger
        }
        if (a[i] >= a[child]) {
            return;                         // parent is big enough
        }
        swap(a[i], a[child]);
        i = child;
    }
}

void heap_sort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {  // build the heap
        sift_down(a, n, i);
    }
    for (int last = n - 1; last > 0; last--) {
        swap(a[0], a[last]);                // biggest goes to the end
        sift_down(a, last, 0);              // repair the smaller heap
    }
}

int main() {
    int a[5] = {12, 11, 13, 5, 6};
    heap_sort(a, 5);
    for (int i = 0; i < 5; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
