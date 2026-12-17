#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
  char *name;
  int age;
} tPet;

tPet *create(const char name[], int age) {
  tPet *m;
  m = malloc(sizeof(tPet));
  if (m == NULL) {
    return NULL;
  }
  m->name = malloc((strlen(name) + 1) * sizeof(char));
  if (m->name == NULL) {
    free(m);
    return NULL;
  }
  strcpy(m->name, name);
  m->age = age;
  return m;
}

void destroy(tPet *m) {
  free(m->name);
  free(m);
}

int main(void) {
  tPet *m;
  m = create("Kira", 4);
  if (m == NULL) {
    return 1;
  }
  printf("%s, %d\n", m->name, m->age);
  destroy(m);
  return 0;
}
