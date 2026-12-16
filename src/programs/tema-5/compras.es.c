#include <stdio.h>

int main(void) {
  int n, suma, cuantas;
  suma = 0;
  cuantas = 0;
  scanf("%d", &n);
  while (n != 0) {
    suma = suma + n;
    cuantas = cuantas + 1;
    scanf("%d", &n);
  }
  printf("%d euros en %d compras\n", suma, cuantas);
  return 0;
}
