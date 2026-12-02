// Chapter 2: insert at the beginning of an array
#include <iostream>
using namespace std;

void insert_begin(int a[], int& n, int value) {
    for (int i = n; i > 0; i--) {
        a[i] = a[i - 1];                    // move one step right
    }
    a[0] = value;
    n++;
}

int main() {
    int a[6] = {10, 20, 30, 40};
    int n = 4;                              // boxes in use
    insert_begin(a, n, 5);
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
