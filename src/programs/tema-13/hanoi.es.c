#include <stdio.h>

void mover(int n, char desde, char hasta, char otro) {
  if (n > 0) {
    mover(n - 1, desde, otro, hasta);
    printf("%c -> %c\n", desde, hasta);
    mover(n - 1, otro, hasta, desde);
  }
}

int main(void) {
  mover(3, 'A', 'C', 'B');
  return 0;
}
