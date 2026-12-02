// Chapter 5: the ready-made sort that C++ gives you
#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
using namespace std;

int main() {
    int marks[5] = {72, 95, 64, 88, 50};
    sort(marks, marks + 5);                 // smallest first
    for (int i = 0; i < 5; i++) {
        cout << marks[i] << " ";
    }
    cout << "\n";

    sort(marks, marks + 5, greater<int>()); // biggest first
    for (int i = 0; i < 5; i++) {
        cout << marks[i] << " ";
    }
    cout << "\n";

    string names[3] = {"Zoya", "Aman", "Riya"};
    sort(names, names + 3);                 // dictionary order
    for (int i = 0; i < 3; i++) {
        cout << names[i] << " ";
    }
    cout << "\n";
    return 0;
}
