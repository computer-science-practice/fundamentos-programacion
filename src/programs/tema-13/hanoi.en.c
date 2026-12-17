#include <stdio.h>

void move(int n, char source, char target, char other) {
  if (n > 0) {
    move(n - 1, source, other, target);
    printf("%c -> %c\n", source, target);
    move(n - 1, other, target, source);
  }
}

int main(void) {
  move(3, 'A', 'C', 'B');
  return 0;
}
