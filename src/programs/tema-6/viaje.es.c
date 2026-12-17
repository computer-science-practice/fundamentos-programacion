#include <stdio.h>

int enMinutos(int horas, int minutos) {
  return horas * 60 + minutos;
}

int main(void) {
  int h, m, salida, llegada;
  scanf("%d %d", &h, &m);
  salida = enMinutos(h, m);
  scanf("%d %d", &h, &m);
  llegada = enMinutos(h, m);
  printf("%d minutos\n", llegada - salida);
  return 0;
}
