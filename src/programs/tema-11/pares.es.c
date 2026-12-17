#include <stdio.h>
#include <stdlib.h>

/* Devuelve un vector nuevo con los n primeros pares, o NULL. Lo libera quien llama. */
int *primerosPares(int n) {
  int *v;
  int i;
  v = malloc(n * sizeof(int));
  if (v != NULL) {
    for (i = 0; i < n; i++) {
      v[i] = 2 * (i + 1);
    }
  }
  return v;
}

int main(void) {
  int *pares;
  pares = primerosPares(5);
  if (pares == NULL) {
    return 1;
  }
  printf("%d %d\n", pares[0], pares[4]);
  free(pares);
  return 0;
}
