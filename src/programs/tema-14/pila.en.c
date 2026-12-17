#include <stdio.h>
#include <stdbool.h>

#define MAX 5

typedef struct {
  int v[MAX];
  int n;
} tStack;

void create(tStack *p) {
  p->n = 0;
}

bool isEmpty(const tStack *p) {
  return p->n == 0;
}

bool isFull(const tStack *p) {
  return p->n == MAX;
}

/* Pre: the stack is not full. */
void push(tStack *p, int x) {
  p->v[p->n] = x;
  p->n++;
}

/* Pre: the stack is not empty. */
void pop(tStack *p, int *x) {
  p->n--;
  *x = p->v[p->n];
}

int main(void) {
  tStack p;
  int x;
  create(&p);
  scanf("%d", &x);
  while (x != 0 && !isFull(&p)) {
    push(&p, x);
    scanf("%d", &x);
  }
  while (!isEmpty(&p)) {
    pop(&p, &x);
    printf("%d ", x);
  }
  printf("\n");
  return 0;
}
