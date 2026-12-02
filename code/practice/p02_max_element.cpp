#include <iostream>
using namespace std;

long long a[100005];               // room for the biggest n allowed (n <= 10^5)

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    long long best = a[0];    // start from a real element, not 0 (all could be negative)
    for (int i = 0; i < n; i++) {
        if (a[i] > best) {
            best = a[i];
        }
    }
    cout << best << "\n";
    return 0;
}
