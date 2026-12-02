// Chapter 8: a hash function turns a key into a box number
#include <iostream>
using namespace std;

int slot_of(int key, int size) {
    return key % size;                      // always 0 to size - 1
}

int main() {
    int keys[5] = {25, 37, 18, 55, 49};
    for (int i = 0; i < 5; i++) {
        cout << keys[i] << " goes to box " << slot_of(keys[i], 7) << "\n";
    }
    return 0;
}
