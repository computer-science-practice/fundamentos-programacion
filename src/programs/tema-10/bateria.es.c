#include <stdio.h>

typedef struct {
  char modelo[10];
  int carga;
} tMovil;

void cargar(tMovil *m, int puntos) {
  m->carga = m->carga + puntos;
  if (m->carga > 100) {
    m->carga = 100;
  }
}

int main(void) {
  tMovil mio = {"Z3", 70};
  cargar(&mio, 45);
  printf("%d\n", mio.carga);
  return 0;
}
