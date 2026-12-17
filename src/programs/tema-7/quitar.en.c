#include <stdio.h>

#define MAX 8

/* Pre: pos goes from 0 to n - 1. Post: v has the same values without the one at pos, in n - 1 positions. */
void removeAt(int v[], int n, int pos) {
  int i;
  for (i = pos; i < n - 1; i++) {
    v[i] = v[i + 1];
  }
}

int main(void) {
  int v[MAX];
  int n, i, item, pos;
  n = 0;
  scanf("%d", &item);
  while (item != 0 && n < MAX) {
    v[n] = item;
    n++;
    scanf("%d", &item);
  }
  scanf("%d", &pos);
  removeAt(v, n, pos - 1);
  n--;
  for (i = 0; i < n; i++) {
    printf("%d ", v[i]);
  }
  printf("\n");
  return 0;
}
