// Chapter 13: longest common subsequence of two words
#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string a = "CAT";
    string b = "CART";
    int t[4][5] = {{0}};                    // t[i][j]: first i and j letters
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 4; j++) {
            if (a[i - 1] == b[j - 1]) {
                t[i][j] = t[i - 1][j - 1] + 1;      // a matching letter
            } else {
                t[i][j] = max(t[i - 1][j], t[i][j - 1]);
            }
        }
    }
    cout << "length: " << t[3][4] << "\n";
    return 0;
}
