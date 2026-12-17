#include <stdio.h>
#include <stdbool.h>

#define MAX 5

typedef struct {
  int v[MAX];
  int n;
} tPila;

void crear(tPila *p) {
  p->n = 0;
}

bool estaVacia(const tPila *p) {
  return p->n == 0;
}

bool estaLlena(const tPila *p) {
  return p->n == MAX;
}

/* Pre: la pila no está llena. */
void apilar(tPila *p, int x) {
  p->v[p->n] = x;
  p->n++;
}

/* Pre: la pila no está vacía. */
void desapilar(tPila *p, int *x) {
  p->n--;
  *x = p->v[p->n];
}

int main(void) {
  tPila p;
  int x;
  crear(&p);
  scanf("%d", &x);
  while (x != 0 && !estaLlena(&p)) {
    apilar(&p, x);
    scanf("%d", &x);
  }
  while (!estaVacia(&p)) {
    desapilar(&p, &x);
    printf("%d ", x);
  }
  printf("\n");
  return 0;
}
