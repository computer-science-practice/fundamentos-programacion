#include <stdio.h>
#include <stdlib.h>

typedef struct nodo {
  int dato;
  struct nodo *sig;
} tNodo;

typedef struct {
  tNodo *primero;
} tLista;

void insertarEnOrden(tLista *l, int x) {
  tNodo *nuevo, *ant, *p;
  nuevo = malloc(sizeof(tNodo));
  if (nuevo == NULL) {
    return;
  }
  nuevo->dato = x;
  ant = NULL;
  p = l->primero;
  while (p != NULL && p->dato < x) {
    ant = p;
    p = p->sig;
  }
  nuevo->sig = p;
  if (ant == NULL) {
    l->primero = nuevo;
  } else {
    ant->sig = nuevo;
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
    insertarEnOrden(&l, x);
    scanf("%d", &x);
  }
  escribir(&l);
  vaciar(&l);
  return 0;
}
