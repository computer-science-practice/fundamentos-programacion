#include <stdio.h>

void inBinary(int n) {
  if (n > 1) {
    inBinary(n / 2);
  }
  printf("%d", n % 2);
}

int main(void) {
  int n;
  scanf("%d", &n);
  inBinary(n);
  printf("\n");
  return 0;
}
