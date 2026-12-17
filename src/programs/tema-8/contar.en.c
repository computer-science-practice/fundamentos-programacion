#include <stdio.h>

int times(const char s[], char c) {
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
  char word[30];
  scanf("%29s", word);
  printf("%d\n", times(word, 'a'));
  return 0;
}
