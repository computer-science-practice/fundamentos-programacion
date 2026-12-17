#include <stdio.h>

void line(int n) {
  int i;
  for (i = 1; i <= n; i++) {
    printf("-");
  }
  printf("\n");
}

int main(void) {
  line(12);
  printf("Plaza Coffee\n");
  line(12);
  printf("Cheers!\n");
  line(7);
  return 0;
}
