#include <stdio.h>

int main(void) {
  int n, i;
  scanf("%d", &n);
  for (i = 1; i <= 5; i++) {
    printf("%d\n", n * i);
  }
  return 0;
}
