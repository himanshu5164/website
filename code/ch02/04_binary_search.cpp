// Chapter 2: binary search -- open the dictionary in the middle, throw away half
#include <iostream>
// a[] is the array (sorted!), n is how many boxes it has.
using namespace std;

// a must be sorted. Returns the index of target, or -1.
int binary_search_index(int a[], int n, int target) {
    int low = 0;                    // first box still in play
    int high = n - 1;               // last box still in play
    while (low <= high) {
        int mid = (low + high) / 2;         // the middle box
        if (a[mid] == target) {
            return mid;                     // found it
        } else if (a[mid] < target) {
            low = mid + 1;                  // throw away the left half
        } else {
            high = mid - 1;                 // throw away the right half
        }
    }
    return -1;                      // nothing left: not there
}

int main() {
    int prices[10] = {5, 12, 18, 23, 37, 41, 59, 64, 78, 90};
    cout << binary_search_index(prices, 10, 41) << "\n";
    cout << binary_search_index(prices, 10, 5) << "\n";
    cout << binary_search_index(prices, 10, 90) << "\n";
    cout << binary_search_index(prices, 10, 50) << "\n";
    return 0;
}
