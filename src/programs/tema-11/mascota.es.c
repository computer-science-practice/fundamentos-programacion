#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
  char *nombre;
  int edad;
} tMascota;

tMascota *crear(const char nombre[], int edad) {
  tMascota *m;
  m = malloc(sizeof(tMascota));
  if (m == NULL) {
    return NULL;
  }
  m->nombre = malloc((strlen(nombre) + 1) * sizeof(char));
  if (m->nombre == NULL) {
    free(m);
    return NULL;
  }
  strcpy(m->nombre, nombre);
  m->edad = edad;
  return m;
}

void borrar(tMascota *m) {
  free(m->nombre);
  free(m);
}

int main(void) {
  tMascota *m;
  m = crear("Kira", 4);
  if (m == NULL) {
    return 1;
  }
  printf("%s, %d\n", m->nombre, m->edad);
  borrar(m);
  return 0;
}
