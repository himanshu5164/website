// Chapter 2: count the steps of common loop shapes, to SEE each complexity
#include <iostream>
using namespace std;

int main() {
    for (int n = 8; n <= 32; n = n * 2) {
        long long one = 1;                 // O(1): one step, whatever n is

        long long half = 0;                // O(log n): keep halving
        for (int i = n; i > 1; i = i / 2) {
            half = half + 1;
        }

        long long line = 0;                // O(n): one loop
        for (int i = 0; i < n; i++) {
            line = line + 1;
        }

        long long nlogn = 0;               // O(n log n): a loop, and inside it a halving loop
        for (int i = 0; i < n; i++) {
            for (int j = n; j > 1; j = j / 2) {
                nlogn = nlogn + 1;
            }
        }

        long long square = 0;              // O(n^2): a loop inside a loop
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                square = square + 1;
            }
        }

        cout << "n=" << n << "  1=" << one << "  log=" << half << "  n=" << line;
        cout << "  nlogn=" << nlogn << "  n^2=" << square << "\n";
    }
    return 0;
}
