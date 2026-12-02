#include <iostream>
using namespace std;

int a[100005];               // room for the biggest n allowed (n <= 10^5)

int main() {
    int n, x;
    cin >> n >> x;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    int low = 0;
    int high = n - 1;
    int answer = -1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (a[mid] == x) {
            answer = mid;         // found one, but an earlier one may exist
            high = mid - 1;       // so keep looking on the left
        } else if (a[mid] < x) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    cout << answer << "\n";
    return 0;
}
