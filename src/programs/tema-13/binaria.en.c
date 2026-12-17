#include <stdio.h>

int find(const int v[], int low, int high, int x) {
  int m;
  if (low > high) {
    return -1;
  }
  m = (low + high) / 2;
  if (v[m] == x) {
    return m;
  }
  if (v[m] < x) {
    return find(v, m + 1, high, x);
  }
  return find(v, low, m - 1, x);
}

int main(void) {
  int v[7] = {2, 5, 8, 12, 16, 23, 38};
  printf("%d %d\n", find(v, 0, 6, 23), find(v, 0, 6, 9));
  return 0;
}
