#include <stdio.h>

#define CARAS 6

int main(void) {
  int cuenta[CARAS] = {0};
  int i, cara;
  scanf("%d", &cara);
  while (cara != 0) {
    cuenta[cara - 1]++;
    scanf("%d", &cara);
  }
  for (i = 0; i < CARAS; i++) {
    printf("%d: %d\n", i + 1, cuenta[i]);
  }
  return 0;
}
