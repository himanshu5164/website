// Chapter 2: visit every element once -> total, and the best day
#include <iostream>
// A plain array: a row of boxes. n says how many boxes there are.
using namespace std;

int main() {
    // Daily steps for one week
    int steps[7] = {4200, 8100, 6500, 12000, 3000, 9800, 7600};
    int n = 7;

    long long total = 0;
    int best_day = 0;                       // index of the best day so far
    for (int i = 0; i < n; i++) {
        total = total + steps[i];
        if (steps[i] > steps[best_day]) {
            best_day = i;                   // found a better day
        }
    }

    cout << "total: " << total << "\n";
    cout << "best day index: " << best_day << " (" << steps[best_day] << " steps)" << "\n";
    return 0;
}
