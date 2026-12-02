// Chapter 8: find two numbers that add to a target, in one pass
#include <iostream>
#include <unordered_map>
using namespace std;

int main() {
    int a[5] = {8, 11, 2, 15, 7};
    int target = 9;
    unordered_map<int, int> seen;           // value -> its index
    for (int i = 0; i < 5; i++) {
        int need = target - a[i];
        if (seen.count(need) == 1) {
            cout << "boxes " << seen[need] << " and " << i << "\n";
            break;
        }
        seen[a[i]] = i;                     // remember this value
    }
    return 0;
}
