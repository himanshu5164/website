// Chapter 14: ready-made algorithms
#include <iostream>
#include <algorithm>
#include <numeric>
using namespace std;

int main() {
    int a[6] = {4, 9, 2, 9, 7, 1};
    cout << "max " << *max_element(a, a + 6) << "\n";
    cout << "sum " << accumulate(a, a + 6, 0) << "\n";
    cout << "nines " << count(a, a + 6, 9) << "\n";
    sort(a, a + 6);
    cout << "has 7: " << binary_search(a, a + 6, 7) << "\n";
    int spot = lower_bound(a, a + 6, 5) - a;    // first box >= 5
    cout << "first >= 5 is " << a[spot] << "\n";
    reverse(a, a + 6);
    cout << "biggest first: " << a[0] << "\n";
    return 0;
}
