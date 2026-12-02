// Chapter 5: shell sort -- insertion sort with big jumps first, then smaller ones
#include <iostream>
using namespace std;

void shell_sort(int a[], int n) {
    for (int gap = n / 2; gap > 0; gap = gap / 2) {
        for (int i = gap; i < n; i++) {
            int card = a[i];
            int j = i;
            while (j >= gap && a[j - gap] > card) {
                a[j] = a[j - gap];          // move it gap boxes right
                j = j - gap;
            }
            a[j] = card;
        }
        cout << "after gap " << gap << ": ";
        for (int i = 0; i < n; i++) {
            cout << a[i] << " ";
        }
        cout << "\n";
    }
}

int main() {
    int a[6] = {23, 12, 1, 8, 34, 2};
    shell_sort(a, 6);
    return 0;
}
