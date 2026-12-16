#include <stdio.h>

int main(void) {
  double purchase, cost;
  scanf("%lf", &purchase);
  cost = 0.0;
  if (purchase < 50.0) {
    cost = 4.95;
  }
  printf("%.2f\n", purchase + cost);
  return 0;
}
