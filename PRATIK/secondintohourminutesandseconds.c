#include<stdio.h>
void main()
{
    int seconds, minutes, hours, remseconds;
    printf("enter how many seconds?\n");
    scanf("%d",&seconds);
    hours = seconds/3600;
    remseconds = seconds %3600;
    minutes = remseconds/60;
    seconds + remseconds %60;
    printf("Time=%d hour:%d:minutes:%d seconds",hours,minutes,seconds);
}