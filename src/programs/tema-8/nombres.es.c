#include <stdio.h>
#include <string.h>

int main(void) {
  char v[3][20];
  int i, largo;
  for (i = 0; i < 3; i++) {
    scanf("%19s", v[i]);
  }
  largo = 0;
  for (i = 1; i < 3; i++) {
    if (strlen(v[i]) > strlen(v[largo])) {
      largo = i;
    }
  }
  printf("%s\n", v[largo]);
  return 0;
}
