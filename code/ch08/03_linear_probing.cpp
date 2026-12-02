// Chapter 8: linear probing -- if a box is taken, try the next one
#include <iostream>
using namespace std;

void insert(int table[], int size, int key) {
    int i = key % size;
    while (table[i] != -1) {                // -1 means empty
        i = (i + 1) % size;                 // next box, wrapping round
    }
    table[i] = key;
}

int find(int table[], int size, int key) {
    int i = key % size;
    while (table[i] != -1) {
        if (table[i] == key) {
            return i;
        }
        i = (i + 1) % size;
    }
    return -1;                              // reached an empty box
}

int main() {
    int table[7] = {-1, -1, -1, -1, -1, -1, -1};
    insert(table, 7, 50);
    insert(table, 7, 700);
    insert(table, 7, 76);
    insert(table, 7, 85);
    insert(table, 7, 92);
    cout << "85 is in box " << find(table, 7, 85) << "\n";
    cout << "99 is in box " << find(table, 7, 99) << "\n";
    return 0;
}
