#include <iostream>
#include <queue>
#include <vector>
using namespace std;

typedef priority_queue<long long, vector<long long>, greater<long long>> MinHeap;

int main() {
    int n, k;
    cin >> n >> k;
    MinHeap best;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        best.push(x);
        if ((int)best.size() > k) {
            best.pop();
        }
    }
    cout << best.top() << "\n";
    return 0;
}
