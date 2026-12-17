#include <stdio.h>

int mayor(int a, int b);

int main(void) {
  printf("%d\n", mayor(8, 13));
  return 0;
}

int mayor(int a, int b) {
  if (a > b) {
    return a;
  }
  return b;
}
