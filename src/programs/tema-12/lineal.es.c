#include <stdio.h>

int buscar(const int v[], int n, int x) {
  int i;
  for (i = 0; i < n; i++) {
    if (v[i] == x) {
      return i;
    }
  }
  return -1;
}

int main(void) {
  int v[6];
  int i, x;
  for (i = 0; i < 6; i++) {
    scanf("%d", &v[i]);
  }
  scanf("%d", &x);
  if (buscar(v, 6, x) >= 0) {
    printf("Está\n");
  } else {
    printf("No está\n");
  }
  return 0;
}
