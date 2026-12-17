#include <stdio.h>
#include <stdlib.h>

int main(void) {
  int *v, *bigger;
  int n = 0, capacity = 2, x;
  v = malloc(capacity * sizeof(int));
  if (v == NULL) {
    return 1;
  }
  scanf("%d", &x);
  while (x != 0) {
    if (n == capacity) {
      capacity = capacity * 2;
      bigger = realloc(v, capacity * sizeof(int));
      if (bigger == NULL) {
        free(v);
        return 1;
      }
      v = bigger;
    }
    v[n] = x;
    n++;
    scanf("%d", &x);
  }
  printf("%d items, room for %d\n", n, capacity);
  free(v);
  return 0;
}
