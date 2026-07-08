import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Registro } from './registro/registro';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Dashboard } from './dashboard/dashboard';
import { ProductosAdmin } from './productos-admin/productos-admin';
import { UsuariosAdmin } from './usuarios-admin/usuarios-admin';
import { PedidosAdmin } from './pedidos-admin/pedidos-admin';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'productos', component: ProductosAdmin },
      { path: 'usuarios', component: UsuariosAdmin },
      { path: 'pedidos', component: PedidosAdmin },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];