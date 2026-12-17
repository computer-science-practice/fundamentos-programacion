#include <stdio.h>
#include <string.h>

int main(void) {
  char name[15], surname[15];
  char account[30];
  scanf("%14s", name);
  scanf("%14s", surname);
  strcpy(account, name);
  strcat(account, ".");
  strcat(account, surname);
  printf("%s\n", account);
  return 0;
}
