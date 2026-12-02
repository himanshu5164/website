#include <iostream>
#include <queue>
#include <vector>
using namespace std;

typedef priority_queue<long long, vector<long long>, greater<long long>> MinHeap;

int main() {
    int n;
    cin >> n;
    priority_queue<long long> heap;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        heap.push(x);
    }
    while (!heap.empty()) {
        cout << heap.top() << " ";
        heap.pop();
    }
    cout << "\n";
    return 0;
}
