#include <stdio.h>
#include <string.h>
#include <stdbool.h>

typedef struct {
  char nombre[20];
  float altura;
  bool interior;
} tPlanta;

int main(void) {
  tPlanta p;
  strcpy(p.nombre, "ficus");
  p.altura = 1.5;
  p.interior = true;
  if (p.interior) {
    printf("%s es de interior\n", p.nombre);
  }
  return 0;
}
