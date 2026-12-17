#include <stdio.h>
#include <string.h>

int main(void) {
  char nombre[15], apellido[15];
  char cuenta[30];
  scanf("%14s", nombre);
  scanf("%14s", apellido);
  strcpy(cuenta, nombre);
  strcat(cuenta, ".");
  strcat(cuenta, apellido);
  printf("%s\n", cuenta);
  return 0;
}
