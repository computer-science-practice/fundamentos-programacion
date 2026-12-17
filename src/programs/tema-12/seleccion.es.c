#include <stdio.h>

void escribir(const int v[], int n) {
  int i;
  for (i = 0; i < n; i++) {
    printf("%d ", v[i]);
  }
  printf("\n");
}

void ordenar(int v[], int n) {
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
    escribir(v, n);
  }
}

int main(void) {
  int v[5];
  int i;
  for (i = 0; i < 5; i++) {
    scanf("%d", &v[i]);
  }
  ordenar(v, 5);
  return 0;
}
