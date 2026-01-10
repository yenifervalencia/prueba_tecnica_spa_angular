import { HttpParams } from "@angular/common/http";
import { Product } from "../entities/product.model";
import { Observable } from "rxjs";

export abstract class ProductGateway {
    abstract read(params?: HttpParams): Observable<Product[]>;
    abstract readById(id: string): Observable<Product>;
}