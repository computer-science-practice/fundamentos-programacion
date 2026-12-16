#include <stdio.h>

int main(void) {
  int a, b, mayor;
  scanf("%d %d", &a, &b);
  if (a > b) {
    mayor = a;
  } else {
    mayor = b;
  }
  printf("%d\n", mayor);
  return 0;
}
