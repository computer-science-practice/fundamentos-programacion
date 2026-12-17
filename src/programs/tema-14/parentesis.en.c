#include <stdio.h>
#include <stdbool.h>

#define MAX 50

typedef struct {
  char v[MAX];
  int n;
} tStack;

bool pair(char open, char close) {
  return (open == '(' && close == ')') || (open == '[' && close == ']');
}

bool balanced(const char s[]) {
  tStack p;
  int i;
  p.n = 0;
  for (i = 0; s[i] != '\0'; i++) {
    if (s[i] == '(' || s[i] == '[') {
      p.v[p.n] = s[i];
      p.n++;
    } else if (s[i] == ')' || s[i] == ']') {
      if (p.n == 0) {
        return false;
      }
      p.n--;
      if (!pair(p.v[p.n], s[i])) {
        return false;
      }
    }
  }
  return p.n == 0;
}

int main(void) {
  char s[MAX];
  scanf("%49s", s);
  if (balanced(s)) {
    printf("Right\n");
  } else {
    printf("Wrong\n");
  }
  return 0;
}
