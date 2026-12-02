// Chapter 11: Floyd-Warshall -- shortest distance between every pair
#include <iostream>
using namespace std;

int main() {
    int d[3][3] = {{0, 9, 2},
                   {999, 0, 999},
                   {999, 3, 0}};            // one-way roads, 999 = none
    for (int k = 0; k < 3; k++) {           // allow city k in the middle
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                if (d[i][k] + d[k][j] < d[i][j]) {
                    d[i][j] = d[i][k] + d[k][j];
                }
            }
        }
    }
    cout << "0 to 1: " << d[0][1] << "\n";
    return 0;
}
