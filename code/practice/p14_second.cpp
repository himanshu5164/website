#include <iostream>
#include <algorithm>
#include <iterator>
#include <map>
#include <set>
#include <string>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    set<int> values;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        values.insert(x);
    }
    if (values.size() < 2) {
        cout << -1 << "\n";
    } else {
        cout << *next(values.rbegin()) << "\n";
    }
    return 0;
}
