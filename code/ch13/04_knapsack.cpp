// Chapter 13: 0/1 knapsack -- take each item whole, or not at all
#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int weight[3] = {2, 3, 4};
    int value[3] = {3, 4, 6};
    int best[6] = {0};                      // best value for each bag size
    for (int i = 0; i < 3; i++) {
        for (int room = 5; room >= weight[i]; room--) {
            int with_item = best[room - weight[i]] + value[i];
            best[room] = max(best[room], with_item);
        }
    }
    cout << "best value: " << best[5] << "\n";
    return 0;
}
