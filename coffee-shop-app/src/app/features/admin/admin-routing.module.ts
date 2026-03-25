import { Routes } from "@angular/router";
import { MenuManagement } from "./menu-management/menu-management";
import { OrderManagement } from "./order-management/order-management";
import { MenuList } from "../menu/menu-list/menu-list";
import { OrderList } from "../order/order-list/order-list";

const routes: Routes = [
  { path: 'menu', component: MenuManagement },
  { path: 'orders', component: OrderManagement }
];