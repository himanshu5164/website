#include <iostream>
using namespace std;

int main() {
    int m;
    cin >> m;
    int hours = m / 60;       // full hours
    int minutes = m % 60;     // what is left over
    cout << hours << " hours " << minutes << " minutes" << "\n";
    return 0;
}
