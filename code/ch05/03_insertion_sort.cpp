// Chapter 5: insertion sort -- arrange cards in your hand, one new card at a time
#include <iostream>
using namespace std;

void print(int a[], int n) {
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
}

void insertion_sort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int card = a[i];                    // the new card
        int j = i - 1;
        while (j >= 0 && a[j] > card) {     // bigger cards move right
            a[j + 1] = a[j];
            j = j - 1;
        }
        a[j + 1] = card;                    // drop the card into the gap
        print(a, n);
    }
}

int main() {
    int hand[5] = {7, 3, 9, 2, 5};
    insertion_sort(hand, 5);
    return 0;
}
