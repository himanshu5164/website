// Chapter 8: an index -- find the block first, then search inside it
#include <iostream>
using namespace std;

int main() {
    int roll[12] = {3, 8, 12, 17, 21, 26, 30, 34, 41, 47, 52, 60};
    int first[4] = {0};                     // first roll number of each block
    for (int b = 0; b < 4; b++) {
        first[b] = roll[b * 3];             // blocks of 3 records
    }
    int target = 34;
    int block = 0;
    while (block + 1 < 4 && first[block + 1] <= target) {
        block++;                            // 1. look in the small index
    }
    for (int i = block * 3; i < block * 3 + 3; i++) {
        if (roll[i] == target) {            // 2. look inside one block
            cout << "record " << i << "\n";
        }
    }
    return 0;
}
