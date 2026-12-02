#include <algorithm>
#include <iostream>
using namespace std;

int a[100005];

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    sort(a, a + n);                     // equal values become neighbours
    int distinct = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] != a[i - 1]) {
            distinct = distinct + 1;
        }
    }
    cout << distinct << "\n";
    return 0;
}
