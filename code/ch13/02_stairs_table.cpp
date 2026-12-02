// Chapter 13: tabulation -- fill a table from the smallest case up
#include <iostream>
using namespace std;

int main() {
    int n = 6;                              // stairs, climbed 1 or 2 at a time
    int ways[7] = {0};
    ways[0] = 1;                            // one way to stand still
    ways[1] = 1;
    for (int i = 2; i <= n; i++) {
        ways[i] = ways[i - 1] + ways[i - 2];
    }
    cout << "ways to climb " << n << ": " << ways[n] << "\n";
    return 0;
}
