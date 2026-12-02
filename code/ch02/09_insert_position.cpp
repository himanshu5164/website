// Chapter 2: insert at any position of an array
#include <iostream>
using namespace std;

void insert_at(int a[], int& n, int pos, int value) {
    for (int i = n; i > pos; i--) {
        a[i] = a[i - 1];                    // move one step right
    }
    a[pos] = value;
    n++;
}

int main() {
    int a[6] = {10, 20, 30, 40};
    int n = 4;                              // boxes in use
    insert_at(a, n, 2, 25);
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
