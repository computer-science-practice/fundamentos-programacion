#include <stdio.h>
#include <string.h>

#define MAX 5

typedef struct {
  char nombre[15];
  int precio;
} tProducto;

typedef struct {
  tProducto v[MAX];
  int n;
} tTabla;

tTabla insertar(tTabla t, tProducto p) {
  if (t.n < MAX) {
    t.v[t.n] = p;
    t.n++;
  }
  return t;
}

/* Post: posicion del producto, o -1 si no esta. */
int buscar(tTabla t, const char nombre[]) {
  int i;
  for (i = 0; i < t.n; i++) {
    if (strcmp(t.v[i].nombre, nombre) == 0) {
      return i;
    }
  }
  return -1;
}

int main(void) {
  tTabla t;
  tProducto p;
  int i, pos;
  char nombre[15];
  t.n = 0;
  for (i = 0; i < 3; i++) {
    scanf("%14s", p.nombre);
    scanf("%d", &p.precio);
    t = insertar(t, p);
  }
  scanf("%14s", nombre);
  pos = buscar(t, nombre);
  if (pos >= 0) {
    printf("%d\n", t.v[pos].precio);
  } else {
    printf("No hay\n");
  }
  return 0;
}
