import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Cart } from './cart/cart/cart';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class Payservice {
  router: any;
  private apiUrl = environment.paymentApiUrl;
  constructor(private http: HttpClient ,private cartService:Cart) {}
  pay() {
  alert('Payment Successful ');
  this.cartService.clear();
  //this.router.navigate(['./or']);
  
}


}
