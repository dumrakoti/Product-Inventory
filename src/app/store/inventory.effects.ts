import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as InventoryActions from './inventory.actions';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ProductService } from '../core/services/product';

@Injectable()
export class InventoryEffects {
  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(InventoryActions.loadProducts),
      switchMap(() =>
        this.productService.getProducts().pipe(
          map((products) =>
            InventoryActions.loadProductsSuccess({ products })
          ),
          catchError((error) =>
            of(InventoryActions.loadProductsFailure({ error: error.message }))
          )
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private productService: ProductService
  ) { }
}