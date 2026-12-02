// Chapter 14: pair -- keep two values together and sort them
#include <iostream>
#include <algorithm>
#include <string>
#include <utility>
#include <vector>
using namespace std;

int main() {
    vector<pair<int, string>> result;
    result.push_back({72, "Ravi"});
    result.push_back({91, "Asha"});
    result.push_back({85, "Meena"});
    sort(result.rbegin(), result.rend());   // biggest marks first
    for (pair<int, string> p : result) {
        cout << p.second << " " << p.first << "\n";
    }
    return 0;
}
