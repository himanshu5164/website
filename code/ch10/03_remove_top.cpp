// Chapter 10: remove the biggest -- move the last up, then sink it
#include <iostream>
using namespace std;

int remove_top(int a[], int& n) {
    int top = a[0];
    n--;
    a[0] = a[n];                            // the last one takes its place
    int i = 0;
    while (2 * i + 1 < n) {
        int child = 2 * i + 1;
        if (child + 1 < n && a[child + 1] > a[child]) {
            child++;                        // pick the bigger child
        }
        if (a[i] >= a[child]) {
            break;
        }
        swap(a[i], a[child]);
        i = child;
    }
    return top;
}

int main() {
    int a[5] = {50, 40, 30, 10, 20};
    int n = 5;
    cout << "took " << remove_top(a, n) << "\n";
    cout << "took " << remove_top(a, n) << "\n";
    cout << "top is now " << a[0] << "\n";
    return 0;
}
