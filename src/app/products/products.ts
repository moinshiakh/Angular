import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FilterpipePipe } from '../filterpipe-pipe';
import { FormsModule } from '@angular/forms';

interface Product{
  name: string;
  price: number;
  description: string;
  img: string;
  //img?: string  // If I want put ? mark this is a optional 
  
}

@Component({
  selector: 'app-products',
  imports: [CommonModule,FilterpipePipe,FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {



  today: Date = new Date();
  search = '';

  actualProducts : any = [];

  constructor(){
    this.actualProducts = this.products;
  }

  // This is done with the Interface (line no- 6)
  @Input() products : any = []
// Single Variable = Only one container will be searched 

// OnClickSearch(){
//   //console.log(this.search);
//  const filter = this.products.filter((product : any) => {
//     return product.name.toLowerCase().includes(this.search.toLowerCase())
//   });
//   this.products = filter;
  
// }
 
//Actual Variable = Products will be searched for the Actual Product / container so we have created the ActualProduct Variable on top (line No - 17 and down) using Constructor
OnClickSearch(){
  console.log(typeof this.actualProducts);
 const filter = this.actualProducts.filter((product : any) => {
    return product.name.toLowerCase().includes(this.search.toLowerCase())
  });
  this.products = filter;
  
}



}
