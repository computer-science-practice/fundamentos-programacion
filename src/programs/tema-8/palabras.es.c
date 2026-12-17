#include <stdio.h>
#include <stdbool.h>
#include <ctype.h>

int main(void) {
  char linea[80];
  int i, n;
  bool dentro;
  fgets(linea, 80, stdin);
  n = 0;
  dentro = false;
  for (i = 0; linea[i] != '\0'; i++) {
    if (isspace(linea[i])) {
      dentro = false;
    } else {
      if (!dentro) {
        n++;
        dentro = true;
      }
    }
  }
  printf("%d\n", n);
  return 0;
}
