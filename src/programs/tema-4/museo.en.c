#include <stdio.h>

int main(void) {
  int age, price;
  scanf("%d", &age);
  if (age < 6) {
    price = 0;
  } else if (age < 18) {
    price = 5;
  } else {
    price = 9;
  }
  printf("%d euros\n", price);
  return 0;
}
