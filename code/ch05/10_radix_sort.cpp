// Chapter 5: radix sort -- sort by ones digit, then tens, then hundreds
#include <iostream>
using namespace std;

int output[100];

void sort_by_digit(int a[], int n, int place) {
    int tally[10] = {0};
    for (int i = 0; i < n; i++) {
        tally[a[i] / place % 10]++;         // how many have each digit
    }
    for (int d = 1; d < 10; d++) {
        tally[d] = tally[d] + tally[d - 1]; // where each digit ends
    }
    for (int i = n - 1; i >= 0; i--) {      // from the back: keeps order
        int d = a[i] / place % 10;
        tally[d]--;
        output[tally[d]] = a[i];
    }
    for (int i = 0; i < n; i++) {
        a[i] = output[i];
    }
}

int main() {
    int a[5] = {170, 45, 802, 24, 66};
    int biggest = 802;
    for (int place = 1; biggest / place > 0; place = place * 10) {
        sort_by_digit(a, 5, place);
        for (int i = 0; i < 5; i++) {
            cout << a[i] << " ";
        }
        cout << "\n";
    }
    return 0;
}
