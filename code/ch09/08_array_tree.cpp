// Chapter 9: a binary tree stored in an array
#include <iostream>
using namespace std;

int main() {
    int tree[7] = {50, 30, 70, 20, -1, 60, 80};    // -1 = no node here
    int n = 7;

    for (int i = 0; i < n; i++) {
        if (tree[i] == -1) {
            continue;
        }
        cout << tree[i] << ":";
        int left = 2 * i + 1;
        int right = 2 * i + 2;
        if (left < n && tree[left] != -1) {
            cout << " left " << tree[left];
        }
        if (right < n && tree[right] != -1) {
            cout << " right " << tree[right];
        }
        cout << "\n";
    }
    return 0;
}
