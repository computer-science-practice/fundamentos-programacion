#include <stdio.h>

void duplicate(int n) {
  n = n * 2;
  printf("Inside: %d\n", n);
}

int main(void) {
  int points = 10;
  duplicate(points);
  printf("Outside: %d\n", points);
  return 0;
}
