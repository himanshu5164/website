// Chapter 2: count the steps of common loop shapes
#include <iostream>
using namespace std;

int main() {
    int n = 4;

    int single = 0;
    for (int i = 0; i < n; i++) {
        single++;                           // n steps
    }

    int in_a_row = 0;
    for (int i = 0; i < n; i++) {
        in_a_row++;
    }
    for (int i = 0; i < n; i++) {
        in_a_row++;                         // n + n steps
    }

    int nested = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            nested++;                       // n * n steps
        }
    }

    int triangle = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            triangle++;                     // n * (n - 1) / 2 steps
        }
    }

    int halving = 0;
    for (int left = n; left > 1; left = left / 2) {
        halving++;                          // log n steps
    }

    cout << "single " << single << "\n";
    cout << "in a row " << in_a_row << "\n";
    cout << "nested " << nested << "\n";
    cout << "triangle " << triangle << "\n";
    cout << "halving " << halving << "\n";
    return 0;
}
