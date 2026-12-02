// Chapter 4: sum of an array, recursively
#include <iostream>
using namespace std;

// Sum of the first n boxes of a
int sum(int a[], int n) {
    if (n == 0) {
        return 0;                           // no boxes: the sum is 0
    }
    return sum(a, n - 1) + a[n - 1];        // the first n - 1 boxes, plus the last one
}

int main() {
    int marks[5] = {72, 85, 64, 90, 58};
    cout << sum(marks, 5) << "\n";
    return 0;
}
