import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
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
  products : Product[] = [
    {
    name:'Smart Watch',
    price: 3999,
    description: 'Premium fitness smartwatch',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'

  },
   {
    name:'Smartphone',
    price: 49999,
    description: 'Latest flagship device',
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'

  },
   {
    name:'Headphones',
    price: 7499,
    description: 'Noise cancelling audio',
    img: 'https://imgs.search.brave.com/BKXTkN9IGOVbqMT4PNv8rzDkxdJFFArrUnT4fJY7VUM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTAv/NDY5LzY0MC9zbWFs/bC9yZWZsZWN0aXZl/LXN1cmZhY2UtYmFj/a2dyb3VuZC13aXRo/LW5vaXNlLWNhbmNl/bGxpbmctYmxhY2st/aGVhZHBob25lcy1h/Z2FpbnN0LXNvbGlk/LWNvbG9yLWJhY2tn/cm91bmQtcGhvdG8u/anBlZw'

  },
  {
    name:'Laptop',
    price: 89999,
    description: 'Ultra performance laptop',
    img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'
  }
];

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
