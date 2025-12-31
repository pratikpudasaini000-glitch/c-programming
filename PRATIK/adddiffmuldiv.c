#include<stdio.h>
void main()
{
    int a,b,c;
    float d;
    printf("enter two numbers");
    scanf("%d%d",&a,&b);
    c=a+b;
    printf("sum of c:%d",c);
    c=a-b;
    printf("\ndifference of c:%d",c);
    c=a*b;
    printf("\nmultiplication of c:%d",c);
    d=(float)a/b;
    printf("\ndiv of c:%f",d);
}