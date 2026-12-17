#include <stdio.h>

#define FACES 6

int main(void) {
  int count[FACES] = {0};
  int i, face;
  scanf("%d", &face);
  while (face != 0) {
    count[face - 1]++;
    scanf("%d", &face);
  }
  for (i = 0; i < FACES; i++) {
    printf("%d: %d\n", i + 1, count[i]);
  }
  return 0;
}
