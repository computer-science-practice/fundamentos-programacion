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
  int x;
  l.primero = NULL;
  scanf("%d", &x);
  while (x != 0) {
    insertarPrimero(&l, x);
    scanf("%d", &x);
  }
  escribir(&l);
  vaciar(&l);
  return 0;
}
