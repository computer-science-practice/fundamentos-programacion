#include <stdio.h>

int main(void) {
  int a = 1, b = 2;
  int *p = &a;
  int *q = &b;
  *p = *q;
  q = p;
  *q = 7;
  printf("%d %d\n", a, b);
  return 0;
}
