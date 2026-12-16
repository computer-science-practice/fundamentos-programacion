#include <stdio.h>

int main(void) {
  int units;
  double price;
  char size;
  scanf("%d", &units);
  scanf("%lf", &price);
  scanf(" %c", &size);
  printf("%d T-shirts, size %c, at %.2f euros each\n", units, size, price);
  return 0;
}
