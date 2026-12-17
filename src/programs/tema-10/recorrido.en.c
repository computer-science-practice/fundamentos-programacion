#include <stdio.h>

int main(void) {
  int v[4] = {3, 8, 2, 6};
  int sum = 0;
  int *p;
  for (p = v; p < v + 4; p++) {
    sum = sum + *p;
  }
  printf("%d\n", sum);
  return 0;
}
