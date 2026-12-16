#include <stdio.h>

int main(void) {
  int a, b, c;
  scanf("%d %d %d", &a, &b, &c);
  if (a <= 0 || b <= 0 || c <= 0) {
    printf("Las medidas no valen\n");
  } else if (a + b <= c || a + c <= b || b + c <= a) {
    printf("No se cierra\n");
  } else if (a == b && b == c) {
    printf("Tres lados iguales\n");
  } else if (a == b || b == c || a == c) {
    printf("Dos lados iguales\n");
  } else {
    printf("Tres lados distintos\n");
  }
  return 0;
}
