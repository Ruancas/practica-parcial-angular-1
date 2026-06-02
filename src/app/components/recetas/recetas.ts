import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecetasApi } from '../../services/recetas-api';

@Component({
  selector: 'app-recetas',
  imports: [CommonModule, FormsModule],
  templateUrl: './recetas.html',
  styleUrl: './recetas.css',
})
export class Recetas {

  name: string="";
  names: Array<any>
  traduccion: string="";

  constructor(private recetasApi: RecetasApi) {
    this.names = new Array<any>();
  }

  getRecetas(name: string){
    this.recetasApi.getRecetas(name).subscribe((data: any) => {
      console.log(data);
      this.names = data;
    }, (error) => {
      console.error(error);
    });
  }

  getTraductor(traduccion: string){
    this.recetasApi.getTraductor(traduccion).subscribe((data:any) =>{
      console.log(data);
      this.traduccion = data.data.translations.translatedText;
    }, (error) => {
      console.error(error);
    });
  }
}
