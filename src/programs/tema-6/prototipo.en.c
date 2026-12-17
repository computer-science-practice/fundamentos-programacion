#include <stdio.h>

int larger(int a, int b);

int main(void) {
  printf("%d\n", larger(8, 13));
  return 0;
}

int larger(int a, int b) {
  if (a > b) {
    return a;
  }
  return b;
}
