#include <iostream>
using namespace std;

long long a[100005];               // room for the biggest n allowed (n <= 10^5)

int main() {
    int n;
    long long k;
    cin >> n >> k;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    int i = 0;                    // cheapest gift
    int j = n - 1;                // most expensive gift
    bool found = false;
    while (i < j) {
        long long sum = a[i] + a[j];
        if (sum == k) {
            found = true;
            break;
        } else if (sum < k) {
            i = i + 1;            // need a bigger sum: move left finger right
        } else {
            j = j - 1;            // need a smaller sum: move right finger left
        }
    }
    if (found) {
        cout << "YES" << "\n";
    } else {
        cout << "NO" << "\n";
    }
    return 0;
}
