// Chapter 2: insert and delete in the middle = shifting elements
#include <iostream>
using namespace std;

void print(int a[], int n) {
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << "\n";
}

// Put value at position pos: everyone after it moves one step right.
// n = how many boxes are in use; the array must have room for one more.
void insert_at(int a[], int& n, int pos, int value) {
    for (int i = n; i > pos; i--) {
        a[i] = a[i - 1];            // move one step right
    }
    a[pos] = value;
    n = n + 1;                      // one more box in use
}

// Remove position pos: everyone after it moves one step left
void delete_at(int a[], int& n, int pos) {
    for (int i = pos; i < n - 1; i++) {
        a[i] = a[i + 1];            // move one step left
    }
    n = n - 1;                      // one box fewer in use
}

int main() {
    int line[10] = {10, 20, 30, 40};   // room for 10 people, 4 in the line
    int n = 4;
    insert_at(line, n, 1, 15);         // someone joins at position 1
    print(line, n);
    delete_at(line, n, 3);             // the person at position 3 leaves
    print(line, n);
    insert_at(line, n, 2, 25);         // someone joins at position 2
    delete_at(line, n, 0);             // the first person leaves
    print(line, n);
    return 0;
}
