#include <iostream>
#include <algorithm>
#include <iterator>
#include <map>
#include <set>
#include <string>
#include <utility>
#include <vector>
using namespace std;

bool ahead(const pair<string, int>& a, const pair<string, int>& b) {
    if (a.second != b.second) {
        return a.second > b.second;         // more marks first
    }
    return a.first < b.first;               // then by name
}

int main() {
    int n;
    cin >> n;
    vector<pair<string, int>> students(n);
    for (int i = 0; i < n; i++) {
        cin >> students[i].first >> students[i].second;
    }
    sort(students.begin(), students.end(), ahead);
    for (pair<string, int> p : students) {
        cout << p.first << " " << p.second << "\n";
    }
    return 0;
}
