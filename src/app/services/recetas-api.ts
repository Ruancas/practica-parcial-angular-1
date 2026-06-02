import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class RecetasApi {

  constructor(private http: HttpClient) {}


  getRecetas(name: string){
    let httpOptions = {
      headers:({
        'x-rapidapi-key': 'ba7a051895msh4b3961d7433e2ddp150650jsn608050ca9de2',
        'x-rapidapi-host': 'low-carb-recipes.p.rapidapi.com',
        'Content-Type': 'application/json'
      })
    };
    return this.http.get('https://low-carb-recipes.p.rapidapi.com/search?name=' + name, httpOptions);
  }

  getTraductor(traduccion: string){
     const body= {
     "q": traduccion,
     "source": "en",
     "target": "es"
     }
    let httpOptions = {
      headers:({
      'x-rapidapi-key': 'ba7a051895msh4b3961d7433e2ddp150650jsn608050ca9de2',
      'x-rapidapi-host': 'deep-translate1.p.rapidapi.com',
      'Content-Type': 'application/json'
    })
  };
  return this.http.post('https://deep-translate1.p.rapidapi.com/language/translate/v2', body, httpOptions)
}
}

