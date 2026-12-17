#include <stdio.h>
#include <stdlib.h>

typedef struct nodo {
  int dato;
  struct nodo *sig;
} tNodo;

typedef struct {
  tNodo *primero;
  tNodo *ultimo;
} tCola;

void encolar(tCola *c, int x) {
  tNodo *n;
  n = malloc(sizeof(tNodo));
  if (n == NULL) {
    return;
  }
  n->dato = x;
  n->sig = NULL;
  if (c->primero == NULL) {
    c->primero = n;
  } else {
    c->ultimo->sig = n;
  }
  c->ultimo = n;
}

/* Pre: la cola no está vacía. */
void desencolar(tCola *c, int *x) {
  tNodo *p;
  p = c->primero;
  *x = p->dato;
  c->primero = p->sig;
  if (c->primero == NULL) {
    c->ultimo = NULL;
  }
  free(p);
}

int main(void) {
  tCola c = {NULL, NULL};
  int i, x;
  for (i = 1; i <= 3; i++) {
    encolar(&c, 10 * i);
  }
  while (c.primero != NULL) {
    desencolar(&c, &x);
    printf("%d ", x);
  }
  printf("\n");
  return 0;
}
