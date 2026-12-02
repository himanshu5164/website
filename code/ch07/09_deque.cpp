// Chapter 7: deque -- add and remove at both ends
#include <iostream>
#include <deque>
#include <string>
using namespace std;

int main() {
    deque<string> line;
    line.push_back("Asha");                 // join at the back
    line.push_back("Ravi");
    line.push_front("Elder");               // join at the front
    line.pop_back();                        // the last one leaves
    for (string person : line) {
        cout << person << "\n";
    }
    return 0;
}
