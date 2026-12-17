#include <stdio.h>

int main(void) {
  int v[4] = {3, 8, 2, 6};
  int suma = 0;
  int *p;
  for (p = v; p < v + 4; p++) {
    suma = suma + *p;
  }
  printf("%d\n", suma);
  return 0;
}
