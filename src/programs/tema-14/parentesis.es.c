#include <stdio.h>
#include <stdbool.h>

#define MAX 50

typedef struct {
  char v[MAX];
  int n;
} tPila;

bool pareja(char abre, char cierra) {
  return (abre == '(' && cierra == ')') || (abre == '[' && cierra == ']');
}

bool equilibrado(const char s[]) {
  tPila p;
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
      if (!pareja(p.v[p.n], s[i])) {
        return false;
      }
    }
  }
  return p.n == 0;
}

int main(void) {
  char s[MAX];
  scanf("%49s", s);
  if (equilibrado(s)) {
    printf("Bien\n");
  } else {
    printf("Mal\n");
  }
  return 0;
}
