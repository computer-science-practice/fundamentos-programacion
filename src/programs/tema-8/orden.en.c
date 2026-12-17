#include <stdio.h>
#include <string.h>

int main(void) {
  char a[20], b[20];
  scanf("%19s", a);
  scanf("%19s", b);
  if (strcmp(a, b) == 0) {
    printf("They are equal\n");
  } else {
    if (strcmp(a, b) < 0) {
      printf("%s", a);
    } else {
      printf("%s", b);
    }
    printf(" goes first\n");
  }
  return 0;
}
