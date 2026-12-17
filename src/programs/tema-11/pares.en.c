#include <stdio.h>
#include <stdlib.h>

/* Returns a new array with the first n even numbers, or NULL. The caller frees it. */
int *firstEvens(int n) {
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
  int *evens;
  evens = firstEvens(5);
  if (evens == NULL) {
    return 1;
  }
  printf("%d %d\n", evens[0], evens[4]);
  free(evens);
  return 0;
}
