// Chapter 2: linear search -- check every box until you find it
#include <iostream>
// a[] is the array, n is how many boxes it has.
using namespace std;

// Returns the index of target, or -1 if it is not there
int linear_search(int a[], int n, int target) {
    // check the boxes from the left, one by one
    for (int i = 0; i < n; i++) {
        if (a[i] == target) {
            return i;               // found it
        }
    }
    return -1;                      // checked every box: not there
}

int main() {
    int roll_numbers[6] = {42, 7, 19, 88, 3, 56};
    cout << linear_search(roll_numbers, 6, 88) << "\n";
    cout << linear_search(roll_numbers, 6, 100) << "\n";
    return 0;
}
