#include <stdio.h>

int main(void) {
  int a, b, larger;
  scanf("%d %d", &a, &b);
  if (a > b) {
    larger = a;
  } else {
    larger = b;
  }
  printf("%d\n", larger);
  return 0;
}
