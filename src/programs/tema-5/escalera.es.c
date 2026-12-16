#include <stdio.h>

int main(void) {
  int n, fila, col;
  scanf("%d", &n);
  for (fila = 1; fila <= n; fila++) {
    for (col = 1; col <= fila; col++) {
      printf("*");
    }
    printf("\n");
  }
  return 0;
}
