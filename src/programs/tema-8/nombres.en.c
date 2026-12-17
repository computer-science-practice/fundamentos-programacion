#include <stdio.h>
#include <string.h>

int main(void) {
  char v[3][20];
  int i, longest;
  for (i = 0; i < 3; i++) {
    scanf("%19s", v[i]);
  }
  longest = 0;
  for (i = 1; i < 3; i++) {
    if (strlen(v[i]) > strlen(v[longest])) {
      longest = i;
    }
  }
  printf("%s\n", v[longest]);
  return 0;
}
