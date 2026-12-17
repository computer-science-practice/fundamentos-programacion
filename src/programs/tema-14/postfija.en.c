#include <stdio.h>
#include <ctype.h>

#define MAX 50

int calculate(const char s[]) {
  int v[MAX], n = 0;
  int i, a, b;
  for (i = 0; s[i] != '\0'; i++) {
    if (isdigit(s[i])) {
      v[n] = s[i] - '0';
      n++;
    } else {
      b = v[n - 1];
      a = v[n - 2];
      n = n - 2;
      if (s[i] == '+') {
        v[n] = a + b;
      } else if (s[i] == '-') {
        v[n] = a - b;
      } else {
        v[n] = a * b;
      }
      n++;
    }
  }
  return v[0];
}

int main(void) {
  char s[MAX];
  scanf("%49s", s);
  printf("%d\n", calculate(s));
  return 0;
}
