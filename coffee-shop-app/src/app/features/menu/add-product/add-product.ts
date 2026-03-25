import { Component } from '@angular/core';
import { MenuService } from '../menuservice';
import { Router } from '@angular/router';
import { Product } from '../../../Product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-product',
 imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './add-product.html',
 styleUrls: ['./add-product.css'],
})
export class AddProduct {


   product: Product = {
    id: 0,
    name: '',
    price: 0,
    category: ''
  };

  constructor(private menuService: MenuService, private router: Router) {}

  save() {
    this.menuService.add(this.product).subscribe(() => {
      this.router.navigate(['/menu']);
    });
}
}


