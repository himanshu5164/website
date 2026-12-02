// Chapter 11: Kruskal -- take the cheapest roads that make no circle
#include <iostream>
using namespace std;

int find_boss(int boss[], int v) {
    while (boss[v] != v) {
        v = boss[v];
    }
    return v;
}

int main() {
    // roads already sorted by length
    int from[5] = {0, 1, 0, 1, 2};
    int to[5] = {2, 2, 1, 3, 3};
    int length[5] = {1, 2, 4, 5, 8};
    int boss[4] = {0, 1, 2, 3};             // each city starts alone
    int total = 0;
    for (int e = 0; e < 5; e++) {
        int a = find_boss(boss, from[e]);
        int b = find_boss(boss, to[e]);
        if (a != b) {                       // joins two groups: no circle
            boss[a] = b;
            total += length[e];
            cout << "take " << from[e] << "-" << to[e] << "\n";
        }
    }
    cout << "network cost " << total << "\n";
    return 0;
}
