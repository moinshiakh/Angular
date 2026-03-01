import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterpipe'
})
export class FilterpipePipe {

  // transform(value: any, ...args: any[]): any {
  //  const filterArr = value.filter((product: any) => {
  //     return product.price > 40000
    
  // });
  // return filterArr;
  // }

//This transform method is used to filter the products based on their price. 
// It takes an array of products (value) and a price threshold (args) as input.
//  The method uses the filter function to create a new array (filterArr) that contains only the products whose price is greater than the specified threshold.
//  Finally, it returns the filtered array of products.
  
    transform(value: any, args: any): any {
   const filterArr = value.filter((product: any) => {
      return product.price > args
    
  });
  return filterArr;
  }
}
