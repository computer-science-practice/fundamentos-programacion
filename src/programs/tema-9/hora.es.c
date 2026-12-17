#include <stdio.h>

typedef struct {
  int h;
  int m;
} tHora;

tHora sumar(tHora t, int minutos) {
  tHora r;
  int total;
  total = t.h * 60 + t.m + minutos;
  r.h = total / 60 % 24;
  r.m = total % 60;
  return r;
}

int main(void) {
  tHora inicio, final;
  scanf("%d %d", &inicio.h, &inicio.m);
  final = sumar(inicio, 135);
  printf("%d h %d min\n", final.h, final.m);
  return 0;
}
