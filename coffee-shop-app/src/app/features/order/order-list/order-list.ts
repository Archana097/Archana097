import { Component } from '@angular/core';
import { OrderService } from '../orderservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
    selector: 'app-order-list',
  templateUrl: './order-list.html',
  imports: [CommonModule,FormsModule], 
  styleUrls: ['./order-list.css'] 
})
export class OrderList {



  orders: any[] = [];

constructor(private orderService: OrderService) {}

ngOnInit() {
  this.loadOrders();
}

loadOrders() {
  this.orderService.getOrders().subscribe(res => {
    this.orders = res as any[];
  });
}

updateStatus(id: number, status: string) {
  this.orderService.updateOrderStatus(id, status)
    .subscribe(() => this.loadOrders());
    console.log(id, status);
}

}
