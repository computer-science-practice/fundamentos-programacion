#include <stdio.h>

#define MAX 4

typedef struct {
  int v[MAX];
  int front;
  int n;
} tQueue;

void create(tQueue *c) {
  c->front = 0;
  c->n = 0;
}

/* Pre: the queue is not full. */
void enqueue(tQueue *c, int x) {
  c->v[(c->front + c->n) % MAX] = x;
  c->n++;
}

/* Pre: the queue is not empty. */
void dequeue(tQueue *c, int *x) {
  *x = c->v[c->front];
  c->front = (c->front + 1) % MAX;
  c->n--;
}

int main(void) {
  tQueue c;
  int i, x;
  create(&c);
  for (i = 1; i <= 4; i++) {
    enqueue(&c, 10 * i);
  }
  dequeue(&c, &x);
  dequeue(&c, &x);
  enqueue(&c, 50);
  while (c.n > 0) {
    dequeue(&c, &x);
    printf("%d ", x);
  }
  printf("\n");
  return 0;
}
