#include <stdio.h>
#include <stdbool.h>

/* Pre: anio > 0. Post: dice si ese anio tiene 366 dias. */
bool esBisiesto(int anio) {
  return (anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0;
}

/* Pre: mes de 1 a 12. Post: cuantos dias tiene ese mes. */
int diasDelMes(int mes, int anio) {
  if (mes == 2) {
    if (esBisiesto(anio)) {
      return 29;
    }
    return 28;
  }
  if (mes == 4 || mes == 6 || mes == 9 || mes == 11) {
    return 30;
  }
  return 31;
}

/* Pre: la fecha existe. Post: su posicion dentro del anio, desde 1. */
int posicion(int dia, int mes, int anio) {
  int i, total;
  total = dia;
  for (i = 1; i < mes; i++) {
    total = total + diasDelMes(i, anio);
  }
  return total;
}

int main(void) {
  int dia, mes, anio;
  scanf("%d %d %d", &dia, &mes, &anio);
  printf("%d\n", posicion(dia, mes, anio));
  return 0;
}
