#include <stdio.h>
#include <string.h>

#define MAX 5

typedef struct {
  char name[15];
  int price;
} tProduct;

typedef struct {
  tProduct v[MAX];
  int n;
} tTable;

tTable insert(tTable t, tProduct p) {
  if (t.n < MAX) {
    t.v[t.n] = p;
    t.n++;
  }
  return t;
}

/* Post: position of the product, or -1 if it is not there. */
int find(tTable t, const char name[]) {
  int i;
  for (i = 0; i < t.n; i++) {
    if (strcmp(t.v[i].name, name) == 0) {
      return i;
    }
  }
  return -1;
}

int main(void) {
  tTable t;
  tProduct p;
  int i, pos;
  char name[15];
  t.n = 0;
  for (i = 0; i < 3; i++) {
    scanf("%14s", p.name);
    scanf("%d", &p.price);
    t = insert(t, p);
  }
  scanf("%14s", name);
  pos = find(t, name);
  if (pos >= 0) {
    printf("%d\n", t.v[pos].price);
  } else {
    printf("Not found\n");
  }
  return 0;
}
