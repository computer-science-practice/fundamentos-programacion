#include <stdio.h>

void enBinario(int n) {
  if (n > 1) {
    enBinario(n / 2);
  }
  printf("%d", n % 2);
}

int main(void) {
  int n;
  scanf("%d", &n);
  enBinario(n);
  printf("\n");
  return 0;
}
