#include <stdio.h>

/* Pre: a y b están ordenados. Post: r tiene los n + m datos, ordenados. */
void mezclar(const int a[], int n, const int b[], int m, int r[]) {
  int i = 0, j = 0, k = 0;
  while (i < n && j < m) {
    if (a[i] <= b[j]) {
      r[k] = a[i];
      i++;
    } else {
      r[k] = b[j];
      j++;
    }
    k++;
  }
  while (i < n) {
    r[k] = a[i];
    i++;
    k++;
  }
  while (j < m) {
    r[k] = b[j];
    j++;
    k++;
  }
}

int main(void) {
  int a[4] = {3, 8, 15, 20}, b[3] = {5, 8, 9};
  int r[7];
  int i;
  mezclar(a, 4, b, 3, r);
  for (i = 0; i < 7; i++) {
    printf("%d ", r[i]);
  }
  printf("\n");
  return 0;
}
