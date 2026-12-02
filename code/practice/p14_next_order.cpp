#include <iostream>
#include <algorithm>
#include <iterator>
#include <map>
#include <set>
#include <string>
#include <utility>
#include <vector>
using namespace std;

int main() {
    string word;
    cin >> word;
    if (next_permutation(word.begin(), word.end())) {
        cout << word << "\n";
    } else {
        cout << "last\n";
    }
    return 0;
}
