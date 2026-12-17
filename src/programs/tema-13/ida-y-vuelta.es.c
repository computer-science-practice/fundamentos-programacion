#include <stdio.h>

void contar(int n) {
  if (n > 0) {
    printf("baja %d\n", n);
    contar(n - 1);
    printf("sube %d\n", n);
  }
}

int main(void) {
  contar(3);
  return 0;
}
