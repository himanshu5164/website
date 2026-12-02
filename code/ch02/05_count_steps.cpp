// Chapter 2: count comparisons to SEE Big-O
// Worst case: search for a value bigger than everything in the array.
#include <iostream>
using namespace std;

// Count how many boxes linear search checks
int linear_steps(int a[], int n, int target) {
    // a[] is the array, n is how many boxes it has
    int steps = 0;
    for (int i = 0; i < n; i++) {
        steps = steps + 1;
        if (a[i] == target) {
            break;                  // found: stop looking
        }
    }
    return steps;
}

int binary_steps(int a[], int n, int target) {
    int steps = 0;
    int low = 0;
    int high = n - 1;
    while (low <= high) {
        steps = steps + 1;
        int mid = (low + high) / 2;
        if (a[mid] == target) {
            break;                  // found: stop looking
        } else if (a[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return steps;
}

int boxes[1000000];                 // room for the biggest size (too big to keep inside main)

int main() {
    int sizes[5] = {10, 100, 1000, 100000, 1000000};
    for (int k = 0; k < 5; k++) {
        int n = sizes[k];
        // use the first n boxes
        for (int i = 0; i < n; i++) {
            boxes[i] = 2 * i;       // sorted even numbers: 0, 2, 4, ...
        }
        int missing = 2 * n;        // bigger than all of them: never found
        cout << "n=" << n << "  linear=" << linear_steps(boxes, n, missing);
        cout << "  binary=" << binary_steps(boxes, n, missing) << "\n";
    }
    return 0;
}
