#include <stdio.h>

int buscar(const int v[], int ini, int fin, int x) {
  int m;
  if (ini > fin) {
    return -1;
  }
  m = (ini + fin) / 2;
  if (v[m] == x) {
    return m;
  }
  if (v[m] < x) {
    return buscar(v, m + 1, fin, x);
  }
  return buscar(v, ini, m - 1, x);
}

int main(void) {
  int v[7] = {2, 5, 8, 12, 16, 23, 38};
  printf("%d %d\n", buscar(v, 0, 6, 23), buscar(v, 0, 6, 9));
  return 0;
}
