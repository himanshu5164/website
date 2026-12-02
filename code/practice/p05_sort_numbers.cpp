#include <algorithm>
#include <iostream>
using namespace std;

int a[100005];               // room for the biggest n allowed (n <= 10^5)

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    sort(a, a + n);
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
    return 0;
}
