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
    int n;
    cin >> n;
    map<string, int> times;
    for (int i = 0; i < n; i++) {
        string word;
        cin >> word;
        times[word]++;
    }
    for (pair<string, int> p : times) {
        cout << p.first << " " << p.second << "\n";
    }
    return 0;
}
