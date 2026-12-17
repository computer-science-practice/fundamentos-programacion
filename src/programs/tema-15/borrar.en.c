#include <stdio.h>
#include <stdlib.h>

typedef struct node {
  int item;
  struct node *next;
} tNode;

typedef struct {
  tNode *first;
} tList;

void insertFirst(tList *l, int x) {
  tNode *n;
  n = malloc(sizeof(tNode));
  if (n != NULL) {
    n->item = x;
    n->next = l->first;
    l->first = n;
  }
}

/* Removes the first node holding x, if there is one. */
void removeItem(tList *l, int x) {
  tNode *prev, *p;
  prev = NULL;
  p = l->first;
  while (p != NULL && p->item != x) {
    prev = p;
    p = p->next;
  }
  if (p != NULL) {
    if (prev == NULL) {
      l->first = p->next;
    } else {
      prev->next = p->next;
    }
    free(p);
  }
}

void show(const tList *l) {
  tNode *p;
  for (p = l->first; p != NULL; p = p->next) {
    printf("%d ", p->item);
  }
  printf("\n");
}

void clear(tList *l) {
  tNode *p;
  while (l->first != NULL) {
    p = l->first;
    l->first = p->next;
    free(p);
  }
}

int main(void) {
  tList l;
  int i, x;
  l.first = NULL;
  for (i = 4; i >= 1; i--) {
    insertFirst(&l, 10 * i);
  }
  scanf("%d", &x);
  removeItem(&l, x);
  show(&l);
  clear(&l);
  return 0;
}
