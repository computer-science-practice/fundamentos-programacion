#include <stdio.h>

void linea(int n) {
  int i;
  for (i = 1; i <= n; i++) {
    printf("-");
  }
  printf("\n");
}

int main(void) {
  linea(12);
  printf("Bar La Plaza\n");
  linea(12);
  printf("Gracias\n");
  linea(7);
  return 0;
}
