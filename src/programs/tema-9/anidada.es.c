#include <stdio.h>

typedef struct {
  int dia;
  int mes;
} tFecha;

typedef struct {
  char titulo[10];
  tFecha cuando;
  int precios[3];
} tConcierto;

int main(void) {
  tConcierto c = {"Aurora", {14, 6}, {20, 35, 60}};
  c.cuando.mes = 7;
  c.precios[0] = 18;
  printf("%s, %d/%d, desde %d euros\n", c.titulo, c.cuando.dia, c.cuando.mes, c.precios[0]);
  return 0;
}
