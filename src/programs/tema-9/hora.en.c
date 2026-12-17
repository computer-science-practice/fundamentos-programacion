#include <stdio.h>

typedef struct {
  int h;
  int m;
} tTime;

tTime add(tTime t, int minutes) {
  tTime r;
  int total;
  total = t.h * 60 + t.m + minutes;
  r.h = total / 60 % 24;
  r.m = total % 60;
  return r;
}

int main(void) {
  tTime start, finish;
  scanf("%d %d", &start.h, &start.m);
  finish = add(start, 135);
  printf("%d h %d min\n", finish.h, finish.m);
  return 0;
}
