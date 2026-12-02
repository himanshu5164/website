// Chapter 1: basic types, and why long long matters
#include <iostream>
#include <string>
using namespace std;

int main() {
    int seats = 72;                     // a whole number
    long long population = 7140000000;  // a BIG whole number
    double price = 199.50;              // a number with a decimal point
    char grade = 'A';                   // one character
    bool is_open = true;                // true or false
    string city = "Pune";               // text

    cout << seats << " " << population << " " << price << " ";
    cout << grade << " " << is_open << " " << city << "\n";

    // 100000 * 100000 is too big for an int.
    // Keep the numbers in long long, and the answer fits.
    long long a = 100000;
    long long answer = a * a;
    cout << "100000 * 100000 = " << answer << "\n";
    return 0;
}
