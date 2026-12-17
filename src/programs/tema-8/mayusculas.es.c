#include <stdio.h>
#include <ctype.h>

void aMayusculas(char s[]) {
  int i;
  for (i = 0; s[i] != '\0'; i++) {
    s[i] = toupper(s[i]);
  }
}

int main(void) {
  char matricula[] = "1234 bcd";
  aMayusculas(matricula);
  printf("%s\n", matricula);
  return 0;
}
