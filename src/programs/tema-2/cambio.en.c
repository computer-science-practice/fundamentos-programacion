#include <stdio.h>

int main(void) {
  int a, b, temp;
  a = 3;
  b = 8;
  temp = a;
  a = b;
  b = temp;
  printf("%d %d\n", a, b);
  return 0;
}
