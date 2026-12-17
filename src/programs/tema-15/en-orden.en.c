#include <stdio.h>
#include <stdlib.h>

typedef struct node {
  int item;
  struct node *next;
} tNode;

typedef struct {
  tNode *first;
} tList;

void insertInOrder(tList *l, int x) {
  tNode *added, *prev, *p;
  added = malloc(sizeof(tNode));
  if (added == NULL) {
    return;
  }
  added->item = x;
  prev = NULL;
  p = l->first;
  while (p != NULL && p->item < x) {
    prev = p;
    p = p->next;
  }
  added->next = p;
  if (prev == NULL) {
    l->first = added;
  } else {
    prev->next = added;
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
  int x;
  l.first = NULL;
  scanf("%d", &x);
  while (x != 0) {
    insertInOrder(&l, x);
    scanf("%d", &x);
  }
  show(&l);
  clear(&l);
  return 0;
}
