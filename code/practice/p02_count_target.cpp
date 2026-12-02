#include <iostream>
using namespace std;

int a[100005];               // room for the biggest n allowed (n <= 10^5)

int main() {
    int n, x;
    cin >> n >> x;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] == x) {
            count = count + 1;
        }
    }
    cout << count << "\n";
    return 0;
}
