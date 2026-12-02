// Chapter 10: a heap lives in an array
#include <iostream>
using namespace std;

bool is_max_heap(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int parent = (i - 1) / 2;
        if (a[parent] < a[i]) {
            return false;                   // a child beats its parent
        }
    }
    return true;
}

int main() {
    int a[6] = {50, 30, 40, 10, 20, 35};
    cout << "children of 30: " << a[2 * 1 + 1] << " " << a[2 * 1 + 2] << "\n";
    cout << "parent of 35: " << a[(5 - 1) / 2] << "\n";
    cout << "max heap: " << is_max_heap(a, 6) << "\n";
    return 0;
}
