#include <stdio.h>

int main(void) {
  double total, share;
  int people;
  scanf("%lf", &total);
  scanf("%d", &people);
  share = total / people;
  printf("Each person pays ");
  printf("%.2f euros\n", share);
  return 0;
}
