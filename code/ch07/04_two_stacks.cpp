// Chapter 7: two stacks share one array, growing towards each other
#include <iostream>
using namespace std;

int main() {
    int a[6] = {0};
    int left = -1;                          // top of the left stack
    int right = 6;                          // top of the right stack
    for (int x = 1; x <= 8; x++) {
        if (left + 1 == right) {
            cout << "full, no room for " << x << "\n";
        } else if (x % 2 == 1) {
            left = left + 1;
            a[left] = x;                    // odd numbers from the left
        } else {
            right = right - 1;
            a[right] = x;                   // even numbers from the right
        }
    }
    for (int i = 0; i < 6; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
