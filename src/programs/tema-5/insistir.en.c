#include <stdio.h>

int main(void) {
  int n;
  do {
    scanf("%d", &n);
  } while (n < 1 || n > 10);
  printf("%d\n", n);
  return 0;
}
