#include <stdio.h>

int buscar(const int v[], int n, int x) {
  int ini, fin, m;
  ini = 0;
  fin = n - 1;
  while (ini <= fin) {
    m = (ini + fin) / 2;
    if (v[m] == x) {
      return m;
    }
    if (v[m] < x) {
      ini = m + 1;
    } else {
      fin = m - 1;
    }
  }
  return -1;
}

int main(void) {
  int v[9];
  int i, x;
  for (i = 0; i < 9; i++) {
    v[i] = 5 * (i + 1);
  }
  scanf("%d", &x);
  if (buscar(v, 9, x) >= 0) {
    printf("Está\n");
  } else {
    printf("No está\n");
  }
  return 0;
}
