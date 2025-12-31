#include<stdio.h>
#include<math.h>
void main()
{
    float p,t,r,ci,si,diff;
    printf("enter the values of p,t and r");
    scanf("%f%f%f",&p,&t,&r);
    ci=p*pow((1+r/100),t)-p;
    printf("the compound intrest is=%.2f",ci);
    si=(p*t*r)/100;
    diff=ci-si;
    printf("\nsimple intrest:%.2f",si);
    printf("\ndifference is:%.2f",diff);

}