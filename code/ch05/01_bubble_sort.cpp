// Chapter 5: bubble sort -- swap neighbours until the biggest floats to the end
#include <iostream>
using namespace std;

void print(int a[], int n) {
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
}

void bubble_sort(int a[], int n) {
    for (int pass = 0; pass < n - 1; pass++) {
        bool swapped = false;
        for (int i = 0; i < n - 1 - pass; i++) {
            if (a[i] > a[i + 1]) {          // wrong order: swap them
                int temp = a[i];
                a[i] = a[i + 1];
                a[i + 1] = temp;
                swapped = true;
            }
        }
        print(a, n);
        if (!swapped) {                     // nothing moved: already sorted
            break;
        }
    }
}

int main() {
    int cards[5] = {5, 1, 4, 2, 8};
    bubble_sort(cards, 5);
    return 0;
}
