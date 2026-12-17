#include <stdio.h>

int formas(int n) {
  if (n <= 1) {
    return 1;
  }
  return formas(n - 1) + formas(n - 2);
}

int main(void) {
  int n;
  scanf("%d", &n);
  printf("%d\n", formas(n));
  return 0;
}
