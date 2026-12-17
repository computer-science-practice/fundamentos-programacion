#include <stdio.h>

void count(int n) {
  if (n > 0) {
    printf("down %d\n", n);
    count(n - 1);
    printf("up %d\n", n);
  }
}

int main(void) {
  count(3);
  return 0;
}
