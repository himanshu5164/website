#include <iostream>
#include <algorithm>
using namespace std;

int w[100005];

int main() {
    int n, limit;
    cin >> n >> limit;
    for (int i = 0; i < n; i++) {
        cin >> w[i];
    }
    sort(w, w + n);
    int light = 0;
    int heavy = n - 1;
    int boats = 0;
    while (light <= heavy) {
        if (w[light] + w[heavy] <= limit) {
            light++;                        // the lightest shares the boat
        }
        heavy--;
        boats++;
    }
    cout << boats << "\n";
    return 0;
}
