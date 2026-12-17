#include <stdio.h>

#define DIAS 5

int main(void) {
  int litros[DIAS];
  int i, total, muchos;
  total = 0;
  for (i = 0; i < DIAS; i++) {
    scanf("%d", &litros[i]);
    total = total + litros[i];
  }
  muchos = 0;
  for (i = 0; i < DIAS; i++) {
    if (litros[i] * DIAS > total) {
      muchos = muchos + 1;
    }
  }
  printf("%d días por encima de la media\n", muchos);
  return 0;
}
