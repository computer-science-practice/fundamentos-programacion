#include <stdio.h>

void share(int total, int people, int *each, int *left) {
  *each = total / people;
  *left = total % people;
}

int main(void) {
  int each, left;
  share(50, 8, &each, &left);
  printf("%d and left over: %d\n", each, left);
  return 0;
}
