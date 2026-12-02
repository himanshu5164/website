#include <iostream>
#include <queue>
#include <vector>
using namespace std;

typedef priority_queue<long long, vector<long long>, greater<long long>> MinHeap;

int main() {
    int m;
    cin >> m;
    priority_queue<long long> heap;
    for (int i = 0; i < m; i++) {
        int type;
        cin >> type;
        if (type == 1) {
            long long x;
            cin >> x;
            heap.push(x);
        } else if (heap.empty()) {
            cout << "empty\n";
        } else {
            cout << heap.top() << "\n";
            heap.pop();
        }
    }
    return 0;
}
