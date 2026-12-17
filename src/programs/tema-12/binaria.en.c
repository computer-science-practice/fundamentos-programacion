#include <stdio.h>

int find(const int v[], int n, int x) {
  int low, high, m;
  low = 0;
  high = n - 1;
  while (low <= high) {
    m = (low + high) / 2;
    if (v[m] == x) {
      return m;
    }
    if (v[m] < x) {
      low = m + 1;
    } else {
      high = m - 1;
    }
  }
  return -1;
}

int main(void) {
  int v[9];
  int i, x;
  for (i = 0; i < 9; i++) {
    v[i] = 5 * (i + 1);
  }
  scanf("%d", &x);
  if (find(v, 9, x) >= 0) {
    printf("Found\n");
  } else {
    printf("Not found\n");
  }
  return 0;
}
