// Chapter 5: count comparisons -- why merge sort wins on big inputs
#include <iostream>
using namespace std;

long long comparisons = 0;                  // how many times two numbers are compared
int a[1000];
int temp[1000];

void fill_reversed(int n) {                 // worst order: biggest first
    for (int i = 0; i < n; i++) {
        a[i] = n - i;
    }
}

void bubble_sort(int n) {
    for (int pass = 0; pass < n - 1; pass++) {
        for (int i = 0; i < n - 1 - pass; i++) {
            comparisons = comparisons + 1;
            if (a[i] > a[i + 1]) {
                int t = a[i];
                a[i] = a[i + 1];
                a[i + 1] = t;
            }
        }
    }
}

void merge_sort(int low, int high) {
    if (low >= high) {
        return;
    }
    int mid = (low + high) / 2;
    merge_sort(low, mid);
    merge_sort(mid + 1, high);
    int i = low;
    int j = mid + 1;
    for (int k = low; k <= high; k++) {
        bool take_left = j > high;          // the right half is used up
        if (i <= mid && j <= high) {
            comparisons = comparisons + 1;
            take_left = a[i] <= a[j];
        }
        if (take_left) {
            temp[k] = a[i];
            i = i + 1;
        } else {
            temp[k] = a[j];
            j = j + 1;
        }
    }
    for (int k = low; k <= high; k++) {
        a[k] = temp[k];
    }
}

int main() {
    int sizes[3] = {4, 100, 1000};
    for (int k = 0; k < 3; k++) {
        int n = sizes[k];
        fill_reversed(n);
        comparisons = 0;
        bubble_sort(n);
        cout << "n=" << n << "  bubble=" << comparisons;
        fill_reversed(n);
        comparisons = 0;
        merge_sort(0, n - 1);
        cout << "  merge=" << comparisons << "\n";
    }
    return 0;
}
