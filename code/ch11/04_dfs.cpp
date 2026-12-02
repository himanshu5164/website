// Chapter 11: depth-first search -- go deep, then come back
#include <iostream>
using namespace std;

void dfs(int g[5][5], int v, bool seen[]) {
    seen[v] = true;
    cout << v << " ";
    for (int u = 0; u < 5; u++) {
        if (g[v][u] == 1 && !seen[u]) {
            dfs(g, u, seen);                // follow this road first
        }
    }
}

int main() {
    int g[5][5] = {{0, 1, 1, 0, 0},
                   {1, 0, 0, 1, 0},
                   {1, 0, 0, 1, 0},
                   {0, 1, 1, 0, 1},
                   {0, 0, 0, 1, 0}};
    bool seen[5] = {false, false, false, false, false};
    dfs(g, 0, seen);
    cout << "\n";
    return 0;
}
