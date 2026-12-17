#include <stdio.h>

void duplicar(int n) {
  n = n * 2;
  printf("Dentro: %d\n", n);
}

int main(void) {
  int puntos = 10;
  duplicar(puntos);
  printf("Fuera: %d\n", puntos);
  return 0;
}
