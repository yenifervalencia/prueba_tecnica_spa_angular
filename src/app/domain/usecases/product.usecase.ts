import { Injectable } from "@angular/core";
import { ProductGateway } from "../gateway/product-gateway";
import { Product } from "../entities/product.model";
import { HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class ProductUsecase {
    /**
     * @Constructor
     * @param _productGateway
     */
    constructor(private _productGateway: ProductGateway) {}

    /**
     * @description Get product list
     * @returns Observable of product entity
     */
    getAllProfessional(
        params?: HttpParams,
    ): Observable<Product[]> {
        return this._productGateway.read(params);
    }
   
    /**
     * @description Get product by id
     * @returns Observable of product entity
     */
    readById(id: string): Observable<Product> {
        return this._productGateway.readById(id);
    }
}