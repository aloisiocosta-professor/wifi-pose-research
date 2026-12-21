#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <math.h>
#include <string.h>
#include "stats.h"
#define MAX_SAMPLES 100000
/* Analyze finite nonnegative application timing values, one per line on stdin. */
int main(int argc, char **argv) {
    (void)argv;
    if (argc != 1) { fputs("Usage: wifi-pose-stats < timings.txt (milliseconds, one value per line)\n", stderr); return 2; }
    double *values = malloc(sizeof(double) * MAX_SAMPLES);
    if (!values) return 2;
    unsigned n = 0; char line[256];
    while (fgets(line, sizeof line, stdin)) {
        if (strlen(line) == sizeof(line) - 1 && !strchr(line, '\n')) { fputs("Input line too long\n", stderr); free(values); return 2; }
        char *end; errno = 0;
        double value = strtod(line, &end);
        if (end == line || errno || !isfinite(value) || value < 0 || value > 1e9 || n == MAX_SAMPLES) {
            fputs("Invalid input or sample limit exceeded\n", stderr); free(values); return 2;
        }
        while (*end == ' ' || *end == '\t' || *end == '\r' || *end == '\n') ++end;
        if (*end) { fputs("Invalid trailing content\n", stderr); free(values); return 2; }
        values[n++] = value;
    }
    if (ferror(stdin) || !n) { fputs("Input missing or unreadable\n", stderr); free(values); return 2; }
    printf("{\"samples\":%u,\"mean_ms\":%.9g,\"population_variance_ms2\":%.9g,\"csiCollected\":false,\"poseEstimated\":false}\n", n, sample_mean(values,n), population_variance(values,n));
    free(values); return 0;
}
