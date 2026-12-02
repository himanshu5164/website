// Chapter 10: insert -- add at the end, then climb up
#include <iostream>
using namespace std;

void insert(int a[], int& n, int value) {
    int i = n;
    a[i] = value;                           // the next free box
    n++;
    while (i > 0 && a[(i - 1) / 2] < a[i]) {
        int parent = (i - 1) / 2;
        swap(a[i], a[parent]);              // bigger than the parent: go up
        i = parent;
    }
}

int main() {
    int a[10] = {0};
    int n = 0;
    insert(a, n, 20);
    insert(a, n, 40);
    insert(a, n, 10);
    insert(a, n, 50);
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
