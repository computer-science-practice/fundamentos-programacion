#include <stdio.h>

typedef struct {
  char model[10];
  int level;
} tPhone;

void charge(tPhone *m, int points) {
  m->level = m->level + points;
  if (m->level > 100) {
    m->level = 100;
  }
}

int main(void) {
  tPhone mine = {"Z3", 70};
  charge(&mine, 45);
  printf("%d\n", mine.level);
  return 0;
}
