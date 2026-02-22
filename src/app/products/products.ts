import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

  products : any = [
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
]
 
}
