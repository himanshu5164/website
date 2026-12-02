// Chapter 3: every character is a small number (its ASCII code)
#include <iostream>
#include <string>
using namespace std;

int main() {
    char c = 'A';
    int code = c;                           // a char is stored as a number
    cout << c << " = " << code << "\n";

    char next = c + 1;                      // the number after 65 is 66: 'B'
    cout << "after A: " << next << "\n";

    // small letter -> capital letter: same distance from 'a' as from 'A'
    string word = "hello";
    int n = word.size();
    for (int i = 0; i < n; i++) {
        if (word[i] >= 'a' && word[i] <= 'z') {
            word[i] = word[i] - 'a' + 'A';
        }
    }
    cout << word << "\n";

    // which letter of the alphabet is 'd'? count from 0
    char d = 'd';
    cout << "d is letter number " << d - 'a' << "\n";
    return 0;
}
