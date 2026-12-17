#include <stdio.h>

void cambiar(int *a, int *b) {
  int t;
  t = *a;
  *a = *b;
  *b = t;
}

int main(void) {
  int x, y;
  scanf("%d %d", &x, &y);
  cambiar(&x, &y);
  printf("%d %d\n", x, y);
  return 0;
}
