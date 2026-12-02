// Chapter 11: breadth-first search -- nearest cities first
#include <iostream>
using namespace std;

int main() {
    int g[5][5] = {{0, 1, 1, 0, 0},
                   {1, 0, 0, 1, 0},
                   {1, 0, 0, 1, 0},
                   {0, 1, 1, 0, 1},
                   {0, 0, 0, 1, 0}};
    int dist[5] = {-1, -1, -1, -1, -1};
    int q[5] = {0};
    int front = 0;
    int rear = 0;
    q[rear++] = 0;                          // start at city 0
    dist[0] = 0;
    while (front < rear) {
        int v = q[front++];
        cout << v << " ";
        for (int u = 0; u < 5; u++) {
            if (g[v][u] == 1 && dist[u] == -1) {
                dist[u] = dist[v] + 1;      // one road further
                q[rear++] = u;
            }
        }
    }
    cout << "\nroads to city 4: " << dist[4] << "\n";
    return 0;
}
