#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long here = 0;
    long long best = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        here = (i == 0) ? x : max(x, here + x);
        best = (i == 0) ? x : max(best, here);
    }
    cout << best << "\n";
    return 0;
}
