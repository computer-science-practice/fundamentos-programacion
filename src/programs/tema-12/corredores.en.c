#include <stdio.h>
#include <string.h>
#include <stdbool.h>

typedef struct {
  char name[10];
  int time;
} tRunner;

/* The shortest time goes first. In a tie, alphabetical order. */
bool goesFirst(tRunner a, tRunner b) {
  if (a.time != b.time) {
    return a.time < b.time;
  }
  return strcmp(a.name, b.name) < 0;
}

void sort(tRunner v[], int n) {
  int i, j;
  tRunner x;
  for (i = 1; i < n; i++) {
    x = v[i];
    j = i - 1;
    while (j >= 0 && goesFirst(x, v[j])) {
      v[j + 1] = v[j];
      j--;
    }
    v[j + 1] = x;
  }
}

int main(void) {
  tRunner v[4] = {{"Nora", 52}, {"Ivo", 49}, {"Ada", 52}, {"Leo", 47}};
  int i;
  sort(v, 4);
  for (i = 0; i < 4; i++) {
    printf("%d. %s (%d)\n", i + 1, v[i].name, v[i].time);
  }
  return 0;
}
