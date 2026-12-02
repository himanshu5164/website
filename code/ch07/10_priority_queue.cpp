// Chapter 7: priority queue -- the most urgent patient goes first
#include <iostream>
using namespace std;

int most_urgent(int urgency[], int n) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (urgency[i] > urgency[best]) {
            best = i;
        }
    }
    return best;
}

int main() {
    int urgency[5] = {2, 9, 4, 7, 1};
    int n = 5;
    while (n > 0) {
        int i = most_urgent(urgency, n);
        cout << urgency[i] << " ";
        urgency[i] = urgency[n - 1];        // fill the hole with the last one
        n--;
    }
    cout << "\n";
    return 0;
}
