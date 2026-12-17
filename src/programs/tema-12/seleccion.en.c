#include <stdio.h>

void show(const int v[], int n) {
  int i;
  for (i = 0; i < n; i++) {
    printf("%d ", v[i]);
  }
  printf("\n");
}

void sort(int v[], int n) {
  int i, j, m, t;
  for (i = 0; i < n - 1; i++) {
    m = i;
    for (j = i + 1; j < n; j++) {
      if (v[j] < v[m]) {
        m = j;
      }
    }
    t = v[i];
    v[i] = v[m];
    v[m] = t;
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
