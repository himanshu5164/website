// Chapter 8: count votes with unordered_map
#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    string ballot[6] = {"asha", "ravi", "asha", "meena", "asha", "ravi"};
    unordered_map<string, int> votes;
    for (int i = 0; i < 6; i++) {
        votes[ballot[i]]++;                 // a new name starts at 0
    }
    string winner = ballot[0];
    for (int i = 1; i < 6; i++) {
        if (votes[ballot[i]] > votes[winner]) {
            winner = ballot[i];
        }
    }
    cout << "names: " << votes.size() << "\n";
    cout << "winner: " << winner << " with " << votes[winner] << "\n";
    return 0;
}
