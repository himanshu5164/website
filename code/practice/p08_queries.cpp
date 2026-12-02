#include <iostream>
#include <unordered_map>
#include <unordered_set>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    unordered_map<int, int> times;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        times[x]++;
    }
    for (int i = 0; i < q; i++) {
        int x;
        cin >> x;
        cout << times[x] << "\n";
    }
    return 0;
}
