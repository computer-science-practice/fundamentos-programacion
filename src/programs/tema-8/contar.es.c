#include <stdio.h>

int veces(const char s[], char c) {
  int i, n;
  n = 0;
  for (i = 0; s[i] != '\0'; i++) {
    if (s[i] == c) {
      n = n + 1;
    }
  }
  return n;
}

int main(void) {
  char palabra[30];
  scanf("%29s", palabra);
  printf("%d\n", veces(palabra, 'a'));
  return 0;
}
