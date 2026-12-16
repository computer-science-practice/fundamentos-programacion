#include <stdio.h>

int main(void) {
  int edad, precio;
  scanf("%d", &edad);
  if (edad < 6) {
    precio = 0;
  } else if (edad < 18) {
    precio = 5;
  } else {
    precio = 9;
  }
  printf("%d euros\n", precio);
  return 0;
}
