import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Productos } from '../../Entidad/productos';
import { HttpResponse } from '@angular/common/http';
import Swal from 'sweetalert2';
import { Servidor } from '../../Servidor/servidor';

@Component({
  selector: 'app-guardar',
  imports: [FormsModule],
  templateUrl: './guardar.html',
  styleUrl: './guardar.css',
})
export class Guardar {

  constructor(
    private router:Router,
    private service:Servidor,
  ){}

  producto:Productos = new Productos();

  guardar(){
    this.service.guardarProducto (this.producto).subscribe({
      next:(response:HttpResponse<any>)=>{
        Swal.fire({
          title:'Guardado!',
          text:'El producto se guardo con exito',
          icon:'success',
          showConfirmButton:false,
          timer:3000,
        });
        this.router.navigate(['listar']);
      },
      error: (error)=>{
        if(error.status === 409){
          Swal.fire({
            title:'Error!',
            text:JSON.stringify(error.error),
            icon:'error',
          });
        }
      },
      complete:() =>{
        console.log('Peticion guardada completamente');
      }
    });
  }

  cancelar(){
    Swal.fire({
      title:'Cancelado',
      text:'Se ha cancelado el registro...',
      icon: 'warning'
    });
    this.router.navigate(['listar']);
  }


}
