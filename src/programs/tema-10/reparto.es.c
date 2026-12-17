#include <stdio.h>

void repartir(int total, int personas, int *cada, int *sobran) {
  *cada = total / personas;
  *sobran = total % personas;
}

int main(void) {
  int cada, sobran;
  repartir(50, 8, &cada, &sobran);
  printf("%d y sobran %d\n", cada, sobran);
  return 0;
}
