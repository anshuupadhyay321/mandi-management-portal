import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { ProductDetail } from './features/product-detail/product-detail';

export const routes: Routes = [
    // 1. Default route: Jab URL khali ho, toh dashboard par bhej do
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

    // 2. Dashboard route
    { path: 'dashboard', component: Dashboard },

    { path: 'product/:slug', component: ProductDetail },

    // 3. Wildcard route (Optional): Agar user galat URL type kare toh dashboard dikhao
    { path: '**', redirectTo: 'dashboard' }
];