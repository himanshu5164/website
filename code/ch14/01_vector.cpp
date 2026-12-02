// Chapter 14: vector -- an array that can grow
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> marks;
    marks.push_back(40);
    marks.push_back(90);
    marks.push_back(70);
    marks.insert(marks.begin(), 55);        // at the front
    marks.erase(marks.begin() + 2);         // remove box 2
    marks.pop_back();                       // remove the last
    for (int m : marks) {
        cout << m << " ";
    }
    cout << "\nsize " << marks.size() << "\n";
    return 0;
}
