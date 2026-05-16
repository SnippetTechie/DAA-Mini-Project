#include <stdio.h>
#include <string.h>
#include <stdlib.h>

static void build_lps(const char *pattern, int *lps) {
    int length = 0;
    int index = 1;

    lps[0] = 0;

    while (pattern[index] != '\0') {
        if (pattern[index] == pattern[length]) {
            length++;
            lps[index] = length;
            index++;
        } else if (length != 0) {
            length = lps[length - 1];
        } else {
            lps[index] = 0;
            index++;
        }
    }
}

int kmp_search(const char *text, const char *pattern) {
    int text_length = (int)strlen(text);
    int pattern_length = (int)strlen(pattern);

    if (text_length == 0 || pattern_length == 0 || pattern_length > text_length) {
        return 0;
    }

    int *lps = (int *)calloc((size_t)pattern_length, sizeof(int));
    if (lps == NULL) {
        return 0;
    }

    build_lps(pattern, lps);

    int text_index = 0;
    int pattern_index = 0;
    int matches = 0;

    while (text_index < text_length) {
        if (text[text_index] == pattern[pattern_index]) {
            text_index++;
            pattern_index++;
        }

        if (pattern_index == pattern_length) {
            matches++;
            pattern_index = lps[pattern_index - 1];
        } else if (text_index < text_length && text[text_index] != pattern[pattern_index]) {
            if (pattern_index != 0) {
                pattern_index = lps[pattern_index - 1];
            } else {
                text_index++;
            }
        }
    }

    free(lps);
    return matches;
}

int main(void) {
    const char *text = "abababacaba";
    const char *pattern = "aba";

    printf("KMP matches: %d\n", kmp_search(text, pattern));
    return 0;
}
