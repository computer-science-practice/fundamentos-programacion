#include <stdio.h>

typedef struct {
  int points;
  int lives;
} tGame;

void win(tGame p) {
  p.points = p.points + 100;
}

int main(void) {
  tGame a = {50, 3};
  tGame b;
  b = a;
  b.lives = 1;
  win(a);
  printf("%d %d\n", a.points, a.lives);
  return 0;
}
