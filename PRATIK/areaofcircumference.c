#include<stdio.h>
#include<math.h>
#define pi 3.14
void main()
{
    int radius;
    float  area,c;
    printf("enter radius");
    scanf("%d",&radius);
    area= pi*pow(radius,2);
    c=2*pi*radius;
    printf("area is:%.2f and circumference is %.2f",area,c);
}