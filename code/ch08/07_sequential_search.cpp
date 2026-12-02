// Chapter 8: sequential search on a sorted list -- stop as soon as a value is too big
#include <iostream>
using namespace std;

// a[] is sorted from small to big, n is how many boxes it has.
// Returns the index of target, or -1 if it is not there
int sequential_search(int a[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (a[i] == target) {
            return i;               // found it
        }
        if (a[i] > target) {
            return -1;              // too big: nothing later can match
        }
    }
    return -1;                      // checked every box: not there
}

int main() {
    int roll_numbers[7] = {5, 12, 18, 23, 37, 41, 59};
    cout << sequential_search(roll_numbers, 7, 23) << "\n";
    cout << sequential_search(roll_numbers, 7, 20) << "\n";
    return 0;
}
