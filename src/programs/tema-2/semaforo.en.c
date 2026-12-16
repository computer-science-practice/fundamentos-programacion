#include <stdio.h>

#define WAIT 30

typedef enum { RED, AMBER, GREEN } tLight;

int main(void) {
  tLight light;
  int seconds;
  light = GREEN;
  seconds = WAIT;
  light = RED;
  return 0;
}
