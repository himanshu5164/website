#include <iostream>
#include <queue>
#include <vector>
using namespace std;

typedef priority_queue<long long, vector<long long>, greater<long long>> MinHeap;

long long a[100005];

int main() {
    int n;
    cin >> n;
    bool ok = true;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        if (i > 0 && a[(i - 1) / 2] < a[i]) {
            ok = false;
        }
    }
    cout << (ok ? "Yes" : "No") << "\n";
    return 0;
}
