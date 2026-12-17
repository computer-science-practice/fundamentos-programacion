#include <stdio.h>
#include <stdbool.h>

void escribir(const int v[], int n) {
  int i;
  for (i = 0; i < n; i++) {
    printf("%d ", v[i]);
  }
  printf("\n");
}

void ordenar(int v[], int n) {
  int i, ultimo, t;
  bool cambios;
  ultimo = n - 1;
  cambios = true;
  while (cambios) {
    cambios = false;
    for (i = 0; i < ultimo; i++) {
      if (v[i] > v[i + 1]) {
        t = v[i];
        v[i] = v[i + 1];
        v[i + 1] = t;
        cambios = true;
      }
    }
    ultimo = ultimo - 1;
    escribir(v, n);
  }
}

int main(void) {
  int v[5];
  int i;
  for (i = 0; i < 5; i++) {
    scanf("%d", &v[i]);
  }
  ordenar(v, 5);
  return 0;
}
