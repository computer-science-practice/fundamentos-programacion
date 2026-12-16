#include <stdio.h>

int main(void) {
  int n, sum, count;
  sum = 0;
  count = 0;
  scanf("%d", &n);
  while (n != 0) {
    sum = sum + n;
    count = count + 1;
    scanf("%d", &n);
  }
  printf("%d euros in %d purchases\n", sum, count);
  return 0;
}
