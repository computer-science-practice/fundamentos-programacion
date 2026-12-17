#include <stdio.h>
#include <stdlib.h>

int main(void) {
  int *v;
  int n, i;
  scanf("%d", &n);
  v = malloc(n * sizeof(int));
  if (v == NULL) {
    return 1;
  }
  for (i = 0; i < n; i++) {
    scanf("%d", &v[i]);
  }
  for (i = n - 1; i >= 0; i--) {
    printf("%d ", v[i]);
  }
  printf("\n");
  free(v);
  return 0;
}
