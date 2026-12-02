// Chapter 12: fill a bag, best value per kilo first
#include <iostream>
using namespace std;

int main() {
    // already sorted by value per kilo: 6, 5, 4
    int weight[3] = {10, 20, 30};
    int value[3] = {60, 100, 120};
    int room = 50;
    double total = 0;
    for (int i = 0; i < 3 && room > 0; i++) {
        if (weight[i] <= room) {            // the whole item fits
            total += value[i];
            room -= weight[i];
        } else {                            // take a part of it
            total += value[i] * (double)room / weight[i];
            room = 0;
        }
    }
    cout << "value " << total << "\n";
    return 0;
}
