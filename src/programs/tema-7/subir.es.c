#include <stdio.h>

void subir(int v[], int n, int cuanto) {
  int i;
  for (i = 0; i < n; i++) {
    v[i] = v[i] + cuanto;
  }
}

int main(void) {
  int precios[4] = {12, 7, 30, 9};
  int i;
  subir(precios, 4, 2);
  for (i = 0; i < 4; i++) {
    printf("%d ", precios[i]);
  }
  printf("\n");
  return 0;
}
