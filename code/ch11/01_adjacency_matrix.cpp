// Chapter 11: store a graph as a table of yes and no
#include <iostream>
using namespace std;

int main() {
    int g[4][4] = {{0}};
    int from[4] = {0, 0, 1, 2};
    int to[4] = {1, 2, 2, 3};
    for (int e = 0; e < 4; e++) {
        g[from[e]][to[e]] = 1;
        g[to[e]][from[e]] = 1;              // a road works both ways
    }
    for (int v = 0; v < 4; v++) {
        int degree = 0;
        for (int u = 0; u < 4; u++) {
            degree += g[v][u];
        }
        cout << "city " << v << " has " << degree << " roads\n";
    }
    return 0;
}
