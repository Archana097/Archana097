import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Cart {

  
  cartItems: any[] = [];

  add(item: any) {
    this.cartItems.push(item);
  }

  getItems() {
    return this.cartItems;
  }

  clear() {
    this.cartItems = [];
  }

}
