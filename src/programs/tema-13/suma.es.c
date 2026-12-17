#include <stdio.h>

int suma(const int v[], int n) {
  if (n == 0) {
    return 0;
  }
  return suma(v, n - 1) + v[n - 1];
}

int main(void) {
  int v[4];
  int i;
  for (i = 0; i < 4; i++) {
    scanf("%d", &v[i]);
  }
  printf("%d\n", suma(v, 4));
  return 0;
}
