#include <stdio.h>

void escribir(const int v[], int n) {
  int i;
  for (i = 0; i < n; i++) {
    printf("%d ", v[i]);
  }
  printf("\n");
}

void ordenar(int v[], int n) {
  int i, j, x;
  for (i = 1; i < n; i++) {
    x = v[i];
    j = i - 1;
    while (j >= 0 && v[j] > x) {
      v[j + 1] = v[j];
      j = j - 1;
    }
    v[j + 1] = x;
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
