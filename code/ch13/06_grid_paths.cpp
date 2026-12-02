// Chapter 13: the cheapest way across a grid, moving right or down
#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int cost[3][3] = {{1, 3, 1},
                      {1, 5, 1},
                      {4, 2, 1}};
    int best[3][3] = {{0}};
    for (int r = 0; r < 3; r++) {
        for (int c = 0; c < 3; c++) {
            if (r == 0 && c == 0) {
                best[r][c] = cost[r][c];
            } else if (r == 0) {
                best[r][c] = best[r][c - 1] + cost[r][c];
            } else if (c == 0) {
                best[r][c] = best[r - 1][c] + cost[r][c];
            } else {
                best[r][c] = min(best[r - 1][c], best[r][c - 1]) + cost[r][c];
            }
        }
    }
    cout << "cheapest: " << best[2][2] << "\n";
    return 0;
}
