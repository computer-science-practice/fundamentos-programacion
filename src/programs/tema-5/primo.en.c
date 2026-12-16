#include <stdio.h>
#include <stdbool.h>

int main(void) {
  int n, d;
  bool prime;
  scanf("%d", &n);
  prime = n > 1;
  d = 2;
  while (prime && d * d <= n) {
    if (n % d == 0) {
      prime = false;
    }
    d++;
  }
  if (prime) {
    printf("It is prime\n");
  } else {
    printf("It is not prime\n");
  }
  return 0;
}
