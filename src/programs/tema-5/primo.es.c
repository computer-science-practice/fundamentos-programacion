#include <stdio.h>
#include <stdbool.h>

int main(void) {
  int n, d;
  bool primo;
  scanf("%d", &n);
  primo = n > 1;
  d = 2;
  while (primo && d * d <= n) {
    if (n % d == 0) {
      primo = false;
    }
    d++;
  }
  if (primo) {
    printf("Es primo\n");
  } else {
    printf("No es primo\n");
  }
  return 0;
}
