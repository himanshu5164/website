// Chapter 2: where an element of a 2D array sits in memory
#include <iostream>
using namespace std;

int main() {
    int marks[3][4] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
    int row = 1;
    int col = 2;
    int base = 1000;                        // address of marks[0][0]
    int size = 4;                           // bytes in one int

    int row_major = base + (row * 4 + col) * size;
    int column_major = base + (col * 3 + row) * size;

    cout << "value: " << marks[row][col] << "\n";
    cout << "row-major address: " << row_major << "\n";
    cout << "column-major address: " << column_major << "\n";
    return 0;
}
