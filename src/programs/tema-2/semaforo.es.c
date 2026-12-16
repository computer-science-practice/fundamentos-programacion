#include <stdio.h>

#define ESPERA 30

typedef enum { ROJO, AMBAR, VERDE } tLuz;

int main(void) {
  tLuz luz;
  int segundos;
  luz = VERDE;
  segundos = ESPERA;
  luz = ROJO;
  return 0;
}
