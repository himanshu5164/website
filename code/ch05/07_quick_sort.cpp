// Chapter 5: quick sort -- put one value in its final place, then sort both sides
#include <iostream>
using namespace std;

int place_pivot(int a[], int low, int high) {
    int pivot = a[high];                    // the value we place
    int spot = low;                         // next box for a smaller value
    for (int i = low; i < high; i++) {
        if (a[i] < pivot) {
            swap(a[i], a[spot]);
            spot = spot + 1;
        }
    }
    swap(a[spot], a[high]);                 // pivot goes between the sides
    return spot;
}

void quick_sort(int a[], int low, int high) {
    if (low >= high) {                      // base case: 0 or 1 value
        return;
    }
    int p = place_pivot(a, low, high);
    quick_sort(a, low, p - 1);              // the smaller side
    quick_sort(a, p + 1, high);             // the bigger side
}

int main() {
    int a[6] = {38, 27, 43, 3, 9, 20};
    quick_sort(a, 0, 5);
    for (int i = 0; i < 6; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
