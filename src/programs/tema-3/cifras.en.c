#include <stdio.h>

int main(void) {
  int n, units, tens, hundreds;
  scanf("%d", &n);
  units = n % 10;
  n = n / 10;
  tens = n % 10;
  n = n / 10;
  hundreds = n;
  printf("%d\n", hundreds + tens + units);
  return 0;
}
