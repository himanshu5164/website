#include <iostream>
using namespace std;

long long a[100005];               // room for the biggest n allowed (n <= 10^5)

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    long long first = a[0];   // biggest so far
    bool has_second = false;  // have we seen a second, different value yet?
    long long second = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > first) {
            second = first;   // old biggest becomes second
            has_second = true;
            first = a[i];
        } else if (a[i] < first) {
            if (!has_second || a[i] > second) {
                second = a[i];
                has_second = true;
            }
        }
        // a[i] == first: same as the biggest, skip it
    }
    if (has_second) {
        cout << second << "\n";
    } else {
        cout << -1 << "\n";
    }
    return 0;
}
