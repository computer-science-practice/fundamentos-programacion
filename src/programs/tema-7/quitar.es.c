#include <stdio.h>

#define MAX 8

/* Pre: pos va de 0 a n - 1. Post: v tiene los mismos valores sin el de pos, en n - 1 posiciones. */
void quitar(int v[], int n, int pos) {
  int i;
  for (i = pos; i < n - 1; i++) {
    v[i] = v[i + 1];
  }
}

int main(void) {
  int v[MAX];
  int n, i, dato, pos;
  n = 0;
  scanf("%d", &dato);
  while (dato != 0 && n < MAX) {
    v[n] = dato;
    n++;
    scanf("%d", &dato);
  }
  scanf("%d", &pos);
  quitar(v, n, pos - 1);
  n--;
  for (i = 0; i < n; i++) {
    printf("%d ", v[i]);
  }
  printf("\n");
  return 0;
}
