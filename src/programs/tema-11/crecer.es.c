#include <stdio.h>
#include <stdlib.h>

int main(void) {
  int *v, *mas;
  int n = 0, capacidad = 2, x;
  v = malloc(capacidad * sizeof(int));
  if (v == NULL) {
    return 1;
  }
  scanf("%d", &x);
  while (x != 0) {
    if (n == capacidad) {
      capacidad = capacidad * 2;
      mas = realloc(v, capacidad * sizeof(int));
      if (mas == NULL) {
        free(v);
        return 1;
      }
      v = mas;
    }
    v[n] = x;
    n++;
    scanf("%d", &x);
  }
  printf("%d datos, sitio para %d\n", n, capacidad);
  free(v);
  return 0;
}
