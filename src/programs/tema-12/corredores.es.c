#include <stdio.h>
#include <string.h>
#include <stdbool.h>

typedef struct {
  char nombre[10];
  int tiempo;
} tCorredor;

/* Va antes el de menos tiempo; si empatan, por orden alfabetico. */
bool vaAntes(tCorredor a, tCorredor b) {
  if (a.tiempo != b.tiempo) {
    return a.tiempo < b.tiempo;
  }
  return strcmp(a.nombre, b.nombre) < 0;
}

void ordenar(tCorredor v[], int n) {
  int i, j;
  tCorredor x;
  for (i = 1; i < n; i++) {
    x = v[i];
    j = i - 1;
    while (j >= 0 && vaAntes(x, v[j])) {
      v[j + 1] = v[j];
      j--;
    }
    v[j + 1] = x;
  }
}

int main(void) {
  tCorredor v[4] = {{"Nora", 52}, {"Ivo", 49}, {"Ada", 52}, {"Leo", 47}};
  int i;
  ordenar(v, 4);
  for (i = 0; i < 4; i++) {
    printf("%d. %s (%d)\n", i + 1, v[i].nombre, v[i].tiempo);
  }
  return 0;
}
