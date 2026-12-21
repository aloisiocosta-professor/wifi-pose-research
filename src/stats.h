#ifndef WIFI_POSE_STATS_H
#define WIFI_POSE_STATS_H
/* Population variance. n must be positive; caller validates finite samples. */
double sample_mean(const double *values, unsigned n);
double population_variance(const double *values, unsigned n);
#endif
