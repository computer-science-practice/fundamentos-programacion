#include <stdio.h>
#include <string.h>

int main(void) {
  char nombre[20];
  int n;
  scanf("%19s", nombre);
  printf("Hola, %s\n", nombre);
  n = strlen(nombre);
  printf("%d letras\n", n);
  return 0;
}
