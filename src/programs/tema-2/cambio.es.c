#include <stdio.h>

int main(void) {
  int a, b, aux;
  a = 3;
  b = 8;
  aux = a;
  a = b;
  b = aux;
  printf("%d %d\n", a, b);
  return 0;
}
