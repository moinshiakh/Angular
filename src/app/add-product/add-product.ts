import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-product',
  imports: [CommonModule,FormsModule ],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct {

    // Add product 14/03/2026
product ={
  name: '',
  price: 0,
  description: '',
  img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'
}


@Output() productEmitter = new EventEmitter();

onSubmit(){
//  this.products.push(this.product);
  // console.log(this.product);
  this.productEmitter.emit(this.product);
  this.product = {
    name: '',
    price: 0,
    description: '',
    img: ''
  }
}
}
