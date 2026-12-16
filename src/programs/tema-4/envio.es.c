#include <stdio.h>

int main(void) {
  double compra, gastos;
  scanf("%lf", &compra);
  gastos = 0.0;
  if (compra < 50.0) {
    gastos = 4.95;
  }
  printf("%.2f\n", compra + gastos);
  return 0;
}
