#include <stdio.h>
#include <stdbool.h>

void show(const int v[], int n) {
  int i;
  for (i = 0; i < n; i++) {
    printf("%d ", v[i]);
  }
  printf("\n");
}

void sort(int v[], int n) {
  int i, last, t;
  bool changes;
  last = n - 1;
  changes = true;
  while (changes) {
    changes = false;
    for (i = 0; i < last; i++) {
      if (v[i] > v[i + 1]) {
        t = v[i];
        v[i] = v[i + 1];
        v[i + 1] = t;
        changes = true;
      }
    }
    last = last - 1;
    show(v, n);
  }
}

int main(void) {
  int v[5];
  int i;
  for (i = 0; i < 5; i++) {
    scanf("%d", &v[i]);
  }
  sort(v, 5);
  return 0;
}
