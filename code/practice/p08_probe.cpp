#include <iostream>
#include <unordered_map>
#include <unordered_set>
using namespace std;

int table[1005];

int main() {
    int size, n;
    cin >> size >> n;
    for (int i = 0; i < size; i++) {
        table[i] = -1;
    }
    for (int k = 0; k < n; k++) {
        int key;
        cin >> key;
        int i = key % size;
        while (table[i] != -1) {
            i = (i + 1) % size;
        }
        table[i] = key;
        cout << i << " ";
    }
    cout << "\n";
    return 0;
}
