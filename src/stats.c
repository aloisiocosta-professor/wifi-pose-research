#include "stats.h"
double sample_mean(const double *values, unsigned n) {
    double mean = 0;
    if (!values || !n) return 0;
    for (unsigned i = 0; i < n; ++i) mean += (values[i] - mean) / (i + 1);
    return mean;
}
double population_variance(const double *values, unsigned n) {
    double mean = 0, m2 = 0;
    if (!values || !n) return 0;
    for (unsigned i = 0; i < n; ++i) {
        double delta = values[i] - mean;
        mean += delta / (i + 1);
        m2 += delta * (values[i] - mean);
    }
    return m2 / n;
}
