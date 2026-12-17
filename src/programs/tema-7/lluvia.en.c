#include <stdio.h>

#define DAYS 5

int main(void) {
  int litres[DAYS];
  int i, total, above;
  total = 0;
  for (i = 0; i < DAYS; i++) {
    scanf("%d", &litres[i]);
    total = total + litres[i];
  }
  above = 0;
  for (i = 0; i < DAYS; i++) {
    if (litres[i] * DAYS > total) {
      above = above + 1;
    }
  }
  printf("%d days above the average\n", above);
  return 0;
}
