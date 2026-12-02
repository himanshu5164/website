#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

long long best[100005];

int main() {
    int n, room;
    cin >> n >> room;
    for (int i = 0; i < n; i++) {
        int w;
        long long v;
        cin >> w >> v;
        for (int r = room; r >= w; r--) {
            best[r] = max(best[r], best[r - w] + v);
        }
    }
    cout << best[room] << "\n";
    return 0;
}
