#include <stdio.h>

#define MAX 4

typedef struct {
  int v[MAX];
  int primero;
  int n;
} tCola;

void crear(tCola *c) {
  c->primero = 0;
  c->n = 0;
}

/* Pre: la cola no está llena. */
void encolar(tCola *c, int x) {
  c->v[(c->primero + c->n) % MAX] = x;
  c->n++;
}

/* Pre: la cola no está vacía. */
void desencolar(tCola *c, int *x) {
  *x = c->v[c->primero];
  c->primero = (c->primero + 1) % MAX;
  c->n--;
}

int main(void) {
  tCola c;
  int i, x;
  crear(&c);
  for (i = 1; i <= 4; i++) {
    encolar(&c, 10 * i);
  }
  desencolar(&c, &x);
  desencolar(&c, &x);
  encolar(&c, 50);
  while (c.n > 0) {
    desencolar(&c, &x);
    printf("%d ", x);
  }
  printf("\n");
  return 0;
}
