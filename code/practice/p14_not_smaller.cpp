#include <iostream>
#include <algorithm>
#include <iterator>
#include <map>
#include <set>
#include <string>
#include <utility>
#include <vector>
using namespace std;

int a[100005];

int main() {
    int n, q;
    cin >> n >> q;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    sort(a, a + n);
    for (int i = 0; i < q; i++) {
        int x;
        cin >> x;
        int spot = lower_bound(a, a + n, x) - a;
        if (spot == n) {
            cout << -1 << "\n";
        } else {
            cout << a[spot] << "\n";
        }
    }
    return 0;
}
