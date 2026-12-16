#include <stdio.h>

int main(void) {
  int unidades;
  double precio;
  char talla;
  scanf("%d", &unidades);
  scanf("%lf", &precio);
  scanf(" %c", &talla);
  printf("%d camisetas, talla %c, a %.2f euros\n", unidades, talla, precio);
  return 0;
}
