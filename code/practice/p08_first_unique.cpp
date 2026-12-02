#include <iostream>
#include <unordered_map>
#include <unordered_set>
using namespace std;

int a[100005];

int main() {
    int n;
    cin >> n;
    unordered_map<int, int> times;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        times[a[i]]++;
    }
    for (int i = 0; i < n; i++) {
        if (times[a[i]] == 1) {
            cout << a[i] << "\n";
            return 0;
        }
    }
    cout << -1 << "\n";
    return 0;
}
