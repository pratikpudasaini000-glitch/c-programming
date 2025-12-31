#include<stdio.h>
void main()
{
    int t,r;
    float p,si;
    printf("enter any three numbers");
    scanf("%f%d%d",&p,&t,&r);
    si=(p*t*r)/100;
    printf("simple intrest:%.2f",si);
}