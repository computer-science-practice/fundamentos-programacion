#include <stdio.h>
#include <string.h>

int main(void) {
  char name[20];
  int n;
  scanf("%19s", name);
  printf("Hello, %s\n", name);
  n = strlen(name);
  printf("%d letters\n", n);
  return 0;
}
