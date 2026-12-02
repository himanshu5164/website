#include <iostream>
using namespace std;

int a[100005];               // room for the biggest n allowed (n <= 10^5)

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    int i = 0;                // left pointer
    int j = n - 1;            // right pointer
    while (i < j) {
        int temp = a[i];      // swap a[i] and a[j]
        a[i] = a[j];
        a[j] = temp;
        i = i + 1;
        j = j - 1;
    }
    for (int k = 0; k < n; k++) {
        cout << a[k] << " ";
    }
    cout << "\n";
    return 0;
}
