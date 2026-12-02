// Chapter 11: Prim -- grow the cheapest network from one city
#include <iostream>
using namespace std;

int main() {
    int g[4][4] = {{0, 4, 1, 0},
                   {4, 0, 2, 5},
                   {1, 2, 0, 8},
                   {0, 5, 8, 0}};
    int cost[4] = {0, 999, 999, 999};     // cheapest road into the network
    bool in[4] = {false, false, false, false};
    int total = 0;
    for (int step = 0; step < 4; step++) {
        int v = -1;
        for (int u = 0; u < 4; u++) {
            if (!in[u] && (v == -1 || cost[u] < cost[v])) {
                v = u;
            }
        }
        in[v] = true;
        total += cost[v];
        for (int u = 0; u < 4; u++) {
            if (g[v][u] > 0 && !in[u] && g[v][u] < cost[u]) {
                cost[u] = g[v][u];
            }
        }
    }
    cout << "network cost " << total << "\n";
    return 0;
}
