// Chapter 5: selection sort -- pick the smallest of what is left, put it next
#include <iostream>
using namespace std;

void print(int a[], int n) {
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
}

void selection_sort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int smallest = i;                   // index of the smallest so far
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[smallest]) {
                smallest = j;
            }
        }
        int temp = a[i];                    // swap it into place i
        a[i] = a[smallest];
        a[smallest] = temp;
        print(a, n);
    }
}

int main() {
    int heights[5] = {64, 25, 12, 22, 11};
    selection_sort(heights, 5);
    return 0;
}
