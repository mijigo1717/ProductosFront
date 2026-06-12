import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Productos } from '../../Entidad/productos';
import { Servidor } from '../../Servidor/servidor';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar.html',
  styleUrl: './listar.css',
})
export class Listar implements OnInit {

  constructor(
    private router:Router,
    private service:Servidor,
){}

producto:Productos = new Productos();
productos!:Productos[];

  ngOnInit(): void {
    this.listar();
  }

  listar(){
    this.service.listarProductos().subscribe({
      //nest:Emite valor
      next:data=>{
        //next se estara ejecuntado siempre qeu el obsevable emita valores
        this.productos = data;

      },
      //error: fallo
      error:(error)=>{
        Swal.fire({
          title:'Ooops.....',
          text:'No se pudieroen cargar los productos',
          icon:'error',
          confirmButtonText:'Aceptar',
        });
      },
      //complete: Proceso transmitido
      complete:()=>{
        console.log('La peticion de listar ha finalizado.');
      },
    })
  }

  editar(producto: Productos){
           Swal.fire({
          title:'Datos Cargados!',
          text:'Los datos del producto se cargaron con exito',
          icon:'success',
          showConfirmButton:false,
          timer:3000,
        }).then(()=> {
          localStorage.setItem('producto_key', JSON.stringify(producto));
          this.router.navigate(['editar']);
        });
  }


  eliminar(producto: Productos){
    Swal.fire({
          title:'EstasSeguro?',
          text:'No podars revertir la eliminancion!!!',
          icon:'warning',
          showCancelButton: true,
          cancelButtonColor:'#e71919',
          confirmButtonColor:'#2fd345',
          confirmButtonText: 'Si, Eliminar',
    }).then((resultado)=>{
      if(resultado.isConfirmed){

       this.service.eliminarProducto(producto.id).subscribe(()=>{
          Swal.fire({
          title:'Eliminado!',
          text:'Tu Producto se ha eliminado exitosamente',
          icon:'success',
      });
    this.listar();
    });          
  }
  });
}



productoEncontrado: Productos = new Productos();

buscarPorNombre(nombre: string){
  if(nombre.trim()==''){
    this.listar();
  }else{
    this.service.buscarPorNombre(nombre).subscribe((data)=>{
      this.productos = [data];
    });
  }
}

buscarPorArea(area: string){
  if(area.trim()==''){
    this.listar();
  }else{
    this.service.buscarPorArea(area).subscribe((data)=>{
      this.productos = data;
    })
  }
}



}