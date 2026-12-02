#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int coin[105];
int best[10005];

int main() {
    int n, amount;
    cin >> n >> amount;
    for (int i = 0; i < n; i++) {
        cin >> coin[i];
    }
    for (int a = 1; a <= amount; a++) {
        best[a] = 1000000;
        for (int i = 0; i < n; i++) {
            if (coin[i] <= a) {
                best[a] = min(best[a], best[a - coin[i]] + 1);
            }
        }
    }
    cout << (best[amount] >= 1000000 ? -1 : best[amount]) << "\n";
    return 0;
}
