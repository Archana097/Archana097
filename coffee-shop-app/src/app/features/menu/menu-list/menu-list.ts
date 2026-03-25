import { Component } from '@angular/core';
import { MenuService } from '../menuservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Product } from '../../../Product';

@Component({
  selector: 'app-menu-list',
  templateUrl: './menu-list.html',
  styleUrls: ['./menu-list.css'],
  imports: [CommonModule, FormsModule],
  standalone: true,
})
export class MenuList {

 
  products: Product[] = [];

  constructor(private menuService: MenuService, private router: Router) {}

  ngOnInit() {
    this.loadProducts();
  }

  addProduct() {
    this.router.navigate(['/add-product']);
  }

  edit(id: number) {
    this.router.navigate(['/edit-product', id]);
  }

  loadProducts() {
    this.menuService.getAll().subscribe((res: Product[]) => {
      this.products = res;
    });
  }

  delete(id: number) {
    this.menuService.delete(id).subscribe(() => {
      this.loadProducts();
    });
  }
}