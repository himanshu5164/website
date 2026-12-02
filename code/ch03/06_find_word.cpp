// Chapter 3: find a word inside a text (what Ctrl+F does)
#include <iostream>
#include <string>
using namespace std;

// Index where word starts in text, or -1
int find_word(string text, string word) {
    int n = text.size();
    int m = word.size();
    for (int start = 0; start + m <= n; start++) {
        int k = 0;                          // letters matched so far
        while (k < m && text[start + k] == word[k]) {
            k = k + 1;
        }
        if (k == m) {
            return start;                   // all m letters matched
        }
    }
    return -1;
}

int main() {
    string text = "the cat sat on the mat";
    cout << find_word(text, "cat") << "\n";
    cout << find_word(text, "mat") << "\n";
    cout << find_word(text, "dog") << "\n";
    return 0;
}
