import { Routes } from '@angular/router';
import { Listar } from './Componentes/listar/listar';
import { Editar } from './Componentes/editar/editar';
import { Guardar } from './Componentes/guardar/guardar';

export const routes: Routes = [
    {
        path:'listar',
        component:Listar
    },{
        path:'guardar',
        component:Guardar
    },{
        path:'editar',
        component:Editar
    }
];
