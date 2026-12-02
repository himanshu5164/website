// Chapter 11: Dijkstra -- shortest distance from city 0
#include <iostream>
using namespace std;

int main() {
    int g[4][4] = {{0, 4, 1, 0},
                   {4, 0, 2, 5},
                   {1, 2, 0, 8},
                   {0, 5, 8, 0}};
    int dist[4] = {0, 999, 999, 999};     // 999 means "no path yet"
    bool done[4] = {false, false, false, false};
    for (int step = 0; step < 4; step++) {
        int v = -1;
        for (int u = 0; u < 4; u++) {
            if (!done[u] && (v == -1 || dist[u] < dist[v])) {
                v = u;                      // nearest unfinished city
            }
        }
        done[v] = true;
        for (int u = 0; u < 4; u++) {
            if (g[v][u] > 0 && dist[v] + g[v][u] < dist[u]) {
                dist[u] = dist[v] + g[v][u];    // a shorter way through v
            }
        }
    }
    for (int u = 0; u < 4; u++) {
        cout << "to " << u << ": " << dist[u] << "\n";
    }
    return 0;
}
