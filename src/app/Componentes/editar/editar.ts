import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import { Productos } from '../../Entidad/productos';
import Swal from 'sweetalert2';
import { HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-editar',
  imports: [FormsModule],
  templateUrl: './editar.html',
  styleUrl: './editar.css',
})
export class Editar implements OnInit{

  constructor(
    private router:Router,
    private service:Servidor,
  ){}

   producto:Productos = new Productos();


  ngOnInit(): void {
    const productoModificado = localStorage.getItem('producto_key');
    if(productoModificado){
      this.producto = JSON.parse(productoModificado);
    }
  }

   editar(){
    this.service.editarProducto(this.producto).subscribe({
      next:(response:HttpResponse <any>) => {
        if(response.status === 200){
          Swal.fire({
            title:'Editado!',
            text:'El producto se edito con exito',
            icon:'success',
            showConfirmButton: false,
            timer: 3500,
          });
          this.router.navigate(['listar']);
        }else{    
          Swal.fire({
            title:'Error!',
            text:'Ocurrio un error durante la edicion',
            icon:'error',
        });
      }

      },
    });
   }

     cancelar(){
       Swal.fire({
         title:'Cancelado!',
         text:'Se ha cancelado la modificacion',
         icon: 'warning'
       });
       this.router.navigate(['listar']);
     }

}
