#include <stdio.h>

void raise(int v[], int n, int amount) {
  int i;
  for (i = 0; i < n; i++) {
    v[i] = v[i] + amount;
  }
}

int main(void) {
  int prices[4] = {12, 7, 30, 9};
  int i;
  raise(prices, 4, 2);
  for (i = 0; i < 4; i++) {
    printf("%d ", prices[i]);
  }
  printf("\n");
  return 0;
}
