// Chapter 3: a string is a row of characters
#include <iostream>
#include <string>
using namespace std;

int main() {
    string name = "Riya";
    int n = name.size();                    // how many characters
    cout << "length: " << n << "\n";
    cout << "first: " << name[0] << "\n";
    cout << "last: " << name[n - 1] << "\n";

    for (int i = 0; i < n; i++) {
        cout << i << ":" << name[i] << " ";
    }
    cout << "\n";

    name[0] = 'P';                          // change one character
    cout << name << "\n";

    string full = name + " Sharma";         // join two strings
    cout << full << "\n";
    return 0;
}
