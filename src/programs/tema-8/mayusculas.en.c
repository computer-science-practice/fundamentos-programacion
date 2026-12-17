#include <stdio.h>
#include <ctype.h>

void toUpperCase(char s[]) {
  int i;
  for (i = 0; s[i] != '\0'; i++) {
    s[i] = toupper(s[i]);
  }
}

int main(void) {
  char plate[] = "1234 bcd";
  toUpperCase(plate);
  printf("%s\n", plate);
  return 0;
}
