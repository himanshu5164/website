#include <iostream>
#include <unordered_map>
#include <unordered_set>
using namespace std;

int main() {
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, long long> seen;
    seen[0] = 1;                            // the empty start
    long long sum = 0;
    long long ways = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        sum += x;
        if (seen.count(sum - k)) {
            ways += seen[sum - k];
        }
        seen[sum]++;
    }
    cout << ways << "\n";
    return 0;
}
