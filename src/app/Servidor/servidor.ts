import { HttpClient, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Productos } from '../Entidad/productos';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Servidor {
  

  constructor(private http: HttpClient){}

  url = 'http://localhost:8003/productos/';

  listarProductos(){

    return this.http.get<Productos[]>(this.url + 'listar');

  }

  //HttpResponse se una para obtener la respuesta http completa (estatus cabecera y body)
  guardarProducto(producto : Productos): Observable<HttpResponse<any>>{
    return this.http.post<any>(this.url + 'guardar' , producto,{
      //Permitir acceder al status y cabeceras de la peticion http
      observe: 'response',
      //Le dice a Angular que si recinbbe una cadena tienen que trabajar con un JASON
      responseType: 'text' as 'json',
    })
  }

  buscarProducto(id: number){
    return this.http.get<Productos>(this.url + 'buscar' + id);
  }

  editarProducto(producto: Productos):Observable<HttpResponse<any>>{
    return this.http.put<any>(this.url + 'editar', producto,{
      observe: 'response',
      responseType: 'text' as 'json',
    })
  }

  eliminarProducto(id: number): Observable<HttpResponse<String>>{
    return this.http.delete<String>(this.url + 'eliminar/' + id,{
      observe: 'response',
      responseType: 'text' as 'json',
    })
  }


  buscarPorNombre(nombre: string){
    return this.http.get<Productos>(this.url + 'buscar-nombre/' + nombre);
  }


  buscarPorArea(area: string){
    return this.http.get<Productos[]>(this.url + 'buscar-area?area=' + area);
  }
}
