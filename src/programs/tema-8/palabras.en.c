#include <stdio.h>
#include <stdbool.h>
#include <ctype.h>

int main(void) {
  char text[80];
  int i, n;
  bool inside;
  fgets(text, 80, stdin);
  n = 0;
  inside = false;
  for (i = 0; text[i] != '\0'; i++) {
    if (isspace(text[i])) {
      inside = false;
    } else {
      if (!inside) {
        n++;
        inside = true;
      }
    }
  }
  printf("%d\n", n);
  return 0;
}
