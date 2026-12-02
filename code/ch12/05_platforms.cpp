// Chapter 12: how many platforms does the station need?
#include <iostream>
using namespace std;

int main() {
    int arrive[5] = {900, 940, 950, 1100, 1500};
    int leave[5] = {910, 1120, 1130, 1200, 1900};   // both sorted
    int i = 0;
    int j = 0;
    int now = 0;
    int most = 0;
    while (i < 5) {
        if (arrive[i] <= leave[j]) {        // a train comes first
            now++;
            i++;
        } else {                            // a train leaves first
            now--;
            j++;
        }
        if (now > most) {
            most = now;
        }
    }
    cout << "platforms " << most << "\n";
    return 0;
}
