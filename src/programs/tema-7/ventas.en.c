#include <stdio.h>

#define ROWS 2
#define COLS 3

int main(void) {
  int m[ROWS][COLS];
  int i, j, sum;
  for (i = 0; i < ROWS; i++) {
    for (j = 0; j < COLS; j++) {
      scanf("%d", &m[i][j]);
    }
  }
  for (i = 0; i < ROWS; i++) {
    sum = 0;
    for (j = 0; j < COLS; j++) {
      sum = sum + m[i][j];
    }
    printf("%d\n", sum);
  }
  return 0;
}
