// Chapter 1: pass by value vs pass by reference
#include <iostream>
using namespace std;

// Gets a COPY: the change stays inside the function
void add_bonus_copy(int marks) {
    marks = marks + 5;
}

// Gets the ORIGINAL (the & makes it a reference): the change is kept
void add_bonus_ref(int& marks) {
    marks = marks + 5;
}

void swap_values(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int marks = 80;
    add_bonus_copy(marks);
    cout << "after copy: " << marks << "\n";
    add_bonus_ref(marks);
    cout << "after ref:  " << marks << "\n";

    int x = 1;
    int y = 2;
    swap_values(x, y);
    cout << "x=" << x << " y=" << y << "\n";
    return 0;
}
