// Chapter 5: merge sort -- split in half, sort each half, merge the two
#include <iostream>
using namespace std;

int temp[100];                              // spare room used while merging

// a[low..mid] and a[mid+1..high] are sorted: merge them into one sorted part
void merge_halves(int a[], int low, int mid, int high) {
    int i = low;                            // next card of the left half
    int j = mid + 1;                        // next card of the right half
    int k = low;
    while (i <= mid && j <= high) {
        if (a[i] <= a[j]) {
            temp[k] = a[i];
            i = i + 1;
        } else {
            temp[k] = a[j];
            j = j + 1;
        }
        k = k + 1;
    }
    while (i <= mid) {                      // leftovers from the left half
        temp[k] = a[i];
        i = i + 1;
        k = k + 1;
    }
    while (j <= high) {                     // leftovers from the right half
        temp[k] = a[j];
        j = j + 1;
        k = k + 1;
    }
    for (int p = low; p <= high; p++) {
        a[p] = temp[p];                     // copy back
    }
}

void merge_sort(int a[], int low, int high) {
    if (low >= high) {
        return;                             // one card is already sorted
    }
    int mid = (low + high) / 2;
    merge_sort(a, low, mid);                // sort the left half
    merge_sort(a, mid + 1, high);           // sort the right half
    merge_halves(a, low, mid, high);
}

int main() {
    int a[6] = {38, 27, 43, 3, 9, 82};
    merge_sort(a, 0, 5);
    for (int i = 0; i < 6; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
