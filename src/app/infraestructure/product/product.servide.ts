import { Injectable } from "@angular/core";
import { ProductGateway } from "../../domain/gateway/product-gateway";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Product } from "../../domain/entities/product.model";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root',
})
export class ProductService extends ProductGateway {
    url = 'https://dummyjson.com/';
    constructor(private _http: HttpClient) {
        super();
    }
    /**
     * @description Get professionals
     * @param params (Optional)
     * @returns Observable of professional entity
     */
    read(params?: HttpParams): Observable<Product[]> {
        return this._http.get<Product[]>(`products`, {
            params,
        });
    }

   
    readById(id: string): Observable<Product> {
        return this._http.get<Product>(`products?id_=${id}`);
    }

    
}
