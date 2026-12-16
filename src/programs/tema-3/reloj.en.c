#include <stdio.h>

int main(void) {
  int minutes, hours, rest;
  scanf("%d", &minutes);
  hours = minutes / 60;
  rest = minutes % 60;
  printf("%d h %d min\n", hours, rest);
  return 0;
}
