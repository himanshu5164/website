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
    sort(a, a + n);
    cout << a[n / 2] << "\n";           // the middle one
    return 0;
}
