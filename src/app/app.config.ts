import {
  ApplicationConfig,
  Provider,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { ProductGateway } from './domain/gateway/product-gateway';
import { ProductService } from './infraestructure/product/product.servide';
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    {
      provide: ProductGateway,
      useClass: ProductService,
    },
  ],
};
