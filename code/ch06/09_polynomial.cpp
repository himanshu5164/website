// Chapter 6: polynomials -- one node per term, biggest power first
#include <iostream>
using namespace std;

struct Term {
    int coeff;
    int power;
    Term* next;
};

Term* add(Term* a, Term* b) {
    Term* start = new Term{0, 0, nullptr};  // empty node before the answer
    Term* tail = start;
    while (a != nullptr && b != nullptr) {
        if (a->power > b->power) {
            tail->next = new Term{a->coeff, a->power, nullptr};
            a = a->next;
        } else if (b->power > a->power) {
            tail->next = new Term{b->coeff, b->power, nullptr};
            b = b->next;
        } else {                            // same power: add them
            tail->next = new Term{a->coeff + b->coeff, a->power, nullptr};
            a = a->next;
            b = b->next;
        }
        tail = tail->next;
    }
    tail->next = (a != nullptr) ? a : b;    // hang what is left
    return start->next;
}

int main() {
    // 5x^2 + 4x^1        and        3x^3 + 6x^2 + 1x^0
    Term* a = new Term{5, 2, new Term{4, 1, nullptr}};
    Term* b = new Term{3, 3, new Term{6, 2, new Term{1, 0, nullptr}}};
    for (Term* t = add(a, b); t != nullptr; t = t->next) {
        cout << t->coeff << "x^" << t->power << " ";
    }
    cout << "\n";
    return 0;
}
