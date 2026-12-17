#include <stdio.h>
#include <stdlib.h>

typedef struct nodo {
  int dato;
  struct nodo *sig;
} tNodo;

typedef struct {
  tNodo *primero;
} tLista;

void insertarPrimero(tLista *l, int x) {
  tNodo *n;
  n = malloc(sizeof(tNodo));
  if (n != NULL) {
    n->dato = x;
    n->sig = l->primero;
    l->primero = n;
  }
}

/* Quita el primer nodo que tenga x, si lo hay. */
void borrar(tLista *l, int x) {
  tNodo *ant, *p;
  ant = NULL;
  p = l->primero;
  while (p != NULL && p->dato != x) {
    ant = p;
    p = p->sig;
  }
  if (p != NULL) {
    if (ant == NULL) {
      l->primero = p->sig;
    } else {
      ant->sig = p->sig;
    }
    free(p);
  }
}

void escribir(const tLista *l) {
  tNodo *p;
  for (p = l->primero; p != NULL; p = p->sig) {
    printf("%d ", p->dato);
  }
  printf("\n");
}

void vaciar(tLista *l) {
  tNodo *p;
  while (l->primero != NULL) {
    p = l->primero;
    l->primero = p->sig;
    free(p);
  }
}

int main(void) {
  tLista l;
  int i, x;
  l.primero = NULL;
  for (i = 4; i >= 1; i--) {
    insertarPrimero(&l, 10 * i);
  }
  scanf("%d", &x);
  borrar(&l, x);
  escribir(&l);
  vaciar(&l);
  return 0;
}
