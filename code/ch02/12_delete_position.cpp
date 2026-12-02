// Chapter 2: delete from any position of an array
#include <iostream>
using namespace std;

void delete_at(int a[], int& n, int pos) {
    for (int i = pos; i < n - 1; i++) {
        a[i] = a[i + 1];                    // move one step left
    }
    n--;
}

int main() {
    int a[6] = {10, 20, 30, 40};
    int n = 4;                              // boxes in use
    delete_at(a, n, 1);
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
