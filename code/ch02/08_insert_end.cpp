// Chapter 2: insert at the end of an array
#include <iostream>
using namespace std;

void insert_end(int a[], int& n, int value) {
    a[n] = value;                           // the first free box
    n++;
}

int main() {
    int a[6] = {10, 20, 30, 40};
    int n = 4;                              // boxes in use
    insert_end(a, n, 50);
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
