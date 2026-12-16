#include <stdio.h>

int main(void) {
  int minutos, horas, resto;
  scanf("%d", &minutos);
  horas = minutos / 60;
  resto = minutos % 60;
  printf("%d h %d min\n", horas, resto);
  return 0;
}
