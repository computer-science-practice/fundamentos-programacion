#include <stdio.h>
#include <stdbool.h>

/* Pre: year > 0. Post: says whether that year has 366 days. */
bool isLeap(int year) {
  return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
}

/* Pre: month from 1 to 12. Post: how many days that month has. */
int daysInMonth(int month, int year) {
  if (month == 2) {
    if (isLeap(year)) {
      return 29;
    }
    return 28;
  }
  if (month == 4 || month == 6 || month == 9 || month == 11) {
    return 30;
  }
  return 31;
}

/* Pre: the date exists. Post: its position within the year, from 1. */
int position(int day, int month, int year) {
  int i, total;
  total = day;
  for (i = 1; i < month; i++) {
    total = total + daysInMonth(i, year);
  }
  return total;
}

int main(void) {
  int day, month, year;
  scanf("%d %d %d", &day, &month, &year);
  printf("%d\n", position(day, month, year));
  return 0;
}
