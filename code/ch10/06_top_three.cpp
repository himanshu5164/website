// Chapter 10: keep only the 3 highest scores with a small min-heap
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int scores[7] = {12, 45, 7, 88, 23, 91, 30};
    priority_queue<int, vector<int>, greater<int>> best;
    for (int i = 0; i < 7; i++) {
        best.push(scores[i]);
        if (best.size() > 3) {
            best.pop();                     // drop the smallest of the four
        }
    }
    while (!best.empty()) {
        cout << best.top() << " ";
        best.pop();
    }
    cout << "\n";
    return 0;
}
