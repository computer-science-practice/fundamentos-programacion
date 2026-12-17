#include <stdio.h>

int inMinutes(int hours, int minutes) {
  return hours * 60 + minutes;
}

int main(void) {
  int h, m, departure, arrival;
  scanf("%d %d", &h, &m);
  departure = inMinutes(h, m);
  scanf("%d %d", &h, &m);
  arrival = inMinutes(h, m);
  printf("%d minutes\n", arrival - departure);
  return 0;
}
