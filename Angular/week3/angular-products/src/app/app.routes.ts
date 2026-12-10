import { Routes } from '@angular/router';

export const routes: Routes = [
    // { path: 'products', component: ProductsPage },
    // { path: 'products/add', component: ProductForm },
    // { path: 'products/:id', component:  ProductDetail},
    // { path: '', redirectTo: '/products', pathMatch: 'full' },
    // // Aquí podríamos cargar un página de error 404 por ejemplo
    // { path: '**', redirectTo: '/products' }

    { path: 'products',
        children: [
            { path: '', component: ProductsPage },
            { path: 'add', component: ProductForm },
            { path: ':id', component: ProductDetail }
        ]
    },
    { path: '', redirectTo: '/products', pathMatch: 'full' },
    { path: '**', redirectTo: '/products' }
];
