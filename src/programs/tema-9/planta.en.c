#include <stdio.h>
#include <string.h>
#include <stdbool.h>

typedef struct {
  char name[20];
  float height;
  bool indoor;
} tPlant;

int main(void) {
  tPlant p;
  strcpy(p.name, "ficus");
  p.height = 1.5;
  p.indoor = true;
  if (p.indoor) {
    printf("%s is an indoor plant\n", p.name);
  }
  return 0;
}
