#include <algorithm>
#include <iostream>
using namespace std;

long long a[100005];

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    sort(a, a + n);                     // the closest pair is now side by side
    long long best = a[1] - a[0];
    for (int i = 2; i < n; i++) {
        if (a[i] - a[i - 1] < best) {
            best = a[i] - a[i - 1];
        }
    }
    cout << best << "\n";
    return 0;
}
