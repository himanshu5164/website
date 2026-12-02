#include <iostream>
using namespace std;

int a[100005];
int b[100005];

int main() {
    int n, m;
    cin >> n >> m;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    for (int j = 0; j < m; j++) {
        cin >> b[j];
    }
    int i = 0;
    int j = 0;
    while (i < n || j < m) {
        if (j >= m || (i < n && a[i] <= b[j])) {
            cout << a[i] << " ";
            i = i + 1;
        } else {
            cout << b[j] << " ";
            j = j + 1;
        }
    }
    cout << "\n";
    return 0;
}
