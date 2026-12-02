// Chapter 2: delete from the beginning of an array
#include <iostream>
using namespace std;

void delete_begin(int a[], int& n) {
    for (int i = 0; i < n - 1; i++) {
        a[i] = a[i + 1];                    // move one step left
    }
    n--;
}

int main() {
    int a[6] = {10, 20, 30, 40};
    int n = 4;                              // boxes in use
    delete_begin(a, n);
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
