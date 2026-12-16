#include <stdio.h>

int main(void) {
  int a, b, c;
  scanf("%d %d %d", &a, &b, &c);
  if (a <= 0 || b <= 0 || c <= 0) {
    printf("The lengths are not valid\n");
  } else if (a + b <= c || a + c <= b || b + c <= a) {
    printf("It does not close\n");
  } else if (a == b && b == c) {
    printf("Three equal sides\n");
  } else if (a == b || b == c || a == c) {
    printf("Two equal sides\n");
  } else {
    printf("Three different sides\n");
  }
  return 0;
}
