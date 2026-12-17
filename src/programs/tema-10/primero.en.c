#include <stdio.h>

int main(void) {
  int n;
  int *p;
  n = 5;
  p = &n;
  *p = *p + 3;
  printf("%d\n", n);
  return 0;
}
