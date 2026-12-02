#include <iostream>
#include <unordered_map>
#include <unordered_set>
using namespace std;

int main() {
    int n;
    long long k;
    cin >> n >> k;
    unordered_set<long long> seen;
    bool found = false;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (seen.count(k - x)) {
            found = true;
        }
        seen.insert(x);
    }
    cout << (found ? "Yes" : "No") << "\n";
    return 0;
}
