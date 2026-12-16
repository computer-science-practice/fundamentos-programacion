#include <stdio.h>

int main(void) {
  int n, unidades, decenas, centenas;
  scanf("%d", &n);
  unidades = n % 10;
  n = n / 10;
  decenas = n % 10;
  n = n / 10;
  centenas = n;
  printf("%d\n", centenas + decenas + unidades);
  return 0;
}
