#include <iostream>
#include <queue>
#include <vector>
using namespace std;

typedef priority_queue<long long, vector<long long>, greater<long long>> MinHeap;

int main() {
    int n;
    cin >> n;
    priority_queue<long long> stones;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        stones.push(x);
    }
    while (stones.size() > 1) {
        long long a = stones.top();
        stones.pop();
        long long b = stones.top();
        stones.pop();
        if (a != b) {
            stones.push(a - b);
        }
    }
    cout << (stones.empty() ? 0 : stones.top()) << "\n";
    return 0;
}
