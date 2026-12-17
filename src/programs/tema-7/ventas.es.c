#include <stdio.h>

#define FILAS 2
#define COLS 3

int main(void) {
  int m[FILAS][COLS];
  int i, j, suma;
  for (i = 0; i < FILAS; i++) {
    for (j = 0; j < COLS; j++) {
      scanf("%d", &m[i][j]);
    }
  }
  for (i = 0; i < FILAS; i++) {
    suma = 0;
    for (j = 0; j < COLS; j++) {
      suma = suma + m[i][j];
    }
    printf("%d\n", suma);
  }
  return 0;
}
