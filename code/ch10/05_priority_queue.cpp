// Chapter 10: priority_queue is a ready-made heap
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    priority_queue<int> biggest;
    priority_queue<int, vector<int>, greater<int>> smallest;
    int marks[5] = {40, 90, 20, 70, 55};
    for (int i = 0; i < 5; i++) {
        biggest.push(marks[i]);
        smallest.push(marks[i]);
    }
    cout << "highest " << biggest.top() << "\n";
    cout << "lowest " << smallest.top() << "\n";
    while (!biggest.empty()) {
        cout << biggest.top() << " ";
        biggest.pop();
    }
    cout << "\n";
    return 0;
}
