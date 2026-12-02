// Chapter 13: the fewest coins, even when greedy fails
#include <iostream>
using namespace std;

int main() {
    int coin[3] = {1, 3, 4};
    int best[7] = {0};                      // best[a] = fewest coins for a
    for (int a = 1; a <= 6; a++) {
        best[a] = 999;
        for (int i = 0; i < 3; i++) {
            if (coin[i] <= a && best[a - coin[i]] + 1 < best[a]) {
                best[a] = best[a - coin[i]] + 1;
            }
        }
    }
    cout << "coins for 6: " << best[6] << "\n";
    return 0;
}
