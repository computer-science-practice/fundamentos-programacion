#include <stdio.h>

int posicionMayor(int v[], int n) {
  int i, pos;
  pos = 0;
  for (i = 1; i < n; i++) {
    if (v[i] > v[pos]) {
      pos = i;
    }
  }
  return pos;
}

int main(void) {
  int saltos[4];
  int i;
  for (i = 0; i < 4; i++) {
    scanf("%d", &saltos[i]);
  }
  printf("%d\n", saltos[posicionMayor(saltos, 4)]);
  return 0;
}
