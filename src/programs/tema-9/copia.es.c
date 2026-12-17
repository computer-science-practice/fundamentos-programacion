#include <stdio.h>

typedef struct {
  int puntos;
  int vidas;
} tPartida;

void ganar(tPartida p) {
  p.puntos = p.puntos + 100;
}

int main(void) {
  tPartida a = {50, 3};
  tPartida b;
  b = a;
  b.vidas = 1;
  ganar(a);
  printf("%d %d\n", a.puntos, a.vidas);
  return 0;
}
