#include <stdio.h>

int main(void) {
  double total, parte;
  int personas;
  scanf("%lf", &total);
  scanf("%d", &personas);
  parte = total / personas;
  printf("Cada persona paga ");
  printf("%.2f euros\n", parte);
  return 0;
}
