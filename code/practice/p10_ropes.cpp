#include <iostream>
#include <queue>
#include <vector>
using namespace std;

typedef priority_queue<long long, vector<long long>, greater<long long>> MinHeap;

int main() {
    int n;
    cin >> n;
    MinHeap ropes;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        ropes.push(x);
    }
    long long cost = 0;
    while (ropes.size() > 1) {
        long long a = ropes.top();
        ropes.pop();
        long long b = ropes.top();
        ropes.pop();
        cost += a + b;
        ropes.push(a + b);
    }
    cout << cost << "\n";
    return 0;
}
