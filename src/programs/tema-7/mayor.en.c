#include <stdio.h>

int positionOfMax(int v[], int n) {
  int i, pos;
  pos = 0;
  for (i = 1; i < n; i++) {
    if (v[i] > v[pos]) {
      pos = i;
    }
  }
  return pos;
}

int main(void) {
  int jumps[4];
  int i;
  for (i = 0; i < 4; i++) {
    scanf("%d", &jumps[i]);
  }
  printf("%d\n", jumps[positionOfMax(jumps, 4)]);
  return 0;
}
