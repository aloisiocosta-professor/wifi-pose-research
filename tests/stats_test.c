#include "../src/stats.h"
int main(void) {
    const double x[] = {10,20,30}, y[] = {7,7,7}, z[] = {1000000000,1000000001,1000000002};
    if (sample_mean(x,3) != 20 || population_variance(x,3) < 66.66666 || population_variance(x,3) > 66.66667) return 1;
    if (population_variance(y,3) != 0 || sample_mean(y,1) != 7) return 2;
    if (population_variance(z,3) < .66666 || population_variance(z,3) > .66667) return 3;
    return 0;
}
