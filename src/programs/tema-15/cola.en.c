#include <stdio.h>
#include <stdlib.h>

typedef struct node {
  int item;
  struct node *next;
} tNode;

typedef struct {
  tNode *first;
  tNode *last;
} tQueue;

void enqueue(tQueue *c, int x) {
  tNode *n;
  n = malloc(sizeof(tNode));
  if (n == NULL) {
    return;
  }
  n->item = x;
  n->next = NULL;
  if (c->first == NULL) {
    c->first = n;
  } else {
    c->last->next = n;
  }
  c->last = n;
}

/* Pre: the queue is not empty. */
void dequeue(tQueue *c, int *x) {
  tNode *p;
  p = c->first;
  *x = p->item;
  c->first = p->next;
  if (c->first == NULL) {
    c->last = NULL;
  }
  free(p);
}

int main(void) {
  tQueue c = {NULL, NULL};
  int i, x;
  for (i = 1; i <= 3; i++) {
    enqueue(&c, 10 * i);
  }
  while (c.first != NULL) {
    dequeue(&c, &x);
    printf("%d ", x);
  }
  printf("\n");
  return 0;
}
