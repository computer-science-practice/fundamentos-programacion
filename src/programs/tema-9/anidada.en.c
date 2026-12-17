#include <stdio.h>

typedef struct {
  int day;
  int month;
} tDate;

typedef struct {
  char title[10];
  tDate when;
  int prices[3];
} tConcert;

int main(void) {
  tConcert c = {"Aurora", {14, 6}, {20, 35, 60}};
  c.when.month = 7;
  c.prices[0] = 18;
  printf("%s, %d/%d, from %d euros\n", c.title, c.when.day, c.when.month, c.prices[0]);
  return 0;
}
