#include <stdio.h>
#include <stdbool.h>

bool esPrimo(int n) {
  int d;
  d = 2;
  while (d * d <= n) {
    if (n % d == 0) {
      return false;
    }
    d = d + 1;
  }
  return n > 1;
}

int main(void) {
  int n;
  for (n = 1; n <= 30; n++) {
    if (esPrimo(n)) {
      printf("%d ", n);
    }
  }
  printf("\n");
  return 0;
}
