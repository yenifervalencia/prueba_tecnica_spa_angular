import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { InputComponent } from '../../../../shared/components/input/input.component';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, map } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { ProductUsecase } from '../../../../domain/usecases/product.usecase';
import { NgFor, NgIf } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-list',
  imports: [
    InputComponent,
    CardComponent,
    NgFor,
    NgIf,
    MatProgressSpinnerModule,
  ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
  standalone: true,
})
export class ListComponent implements OnInit, AfterViewInit {
  valueInput = new FormControl({ value: null, disabled: false });
  public params = new HttpParams({
    fromObject: {
      limit: 20,
      skip: 0,
    },
  });
  public list: any = [];

  public scroll: number = 0;

  public finish: boolean = false;
  public loadingData: boolean = false;
  public loading: boolean = true;
  @ViewChild('tableContainer') tableContainer!: ElementRef;

  constructor(private _productUseCase: ProductUsecase) {}

  ngOnInit(): void {
    this.valueInput.valueChanges
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        filter(() => true)
      )
      .subscribe(() => {
        this.params = new HttpParams({
          fromObject: {
            limit: 20,
            skip: 0,
          },
        });
        this.list = [];
        this.getData();
      });
    this.getData();
  }

  public getData(): void {
    this.loading = true;
    if (this.valueInput.value) {
      this.params = this.params.set('q', this.valueInput.value!);
    }
    this._productUseCase
      .getAllProduct(this.params)
      .pipe(
        map((response: any) => {
          const currentData = Array.isArray(this.list?.data)
            ? this.list.data
            : [];

          const combinedData = [...currentData, ...response.products];

          return {
            data: combinedData,
            total: response.total,
            skip: response.skip,
            limit: response.limit,
          };
        })
      )
      .subscribe({
        next: (combinedResponse) => {
          this.list = combinedResponse;
          this.loadingData = false;
          if (this.list.data.length === this.list.total) {
            this.finish = true;
          } else {
            this.finish = false;
          }
          this.loading = false;
        },
        error: (error) => {
          this.loading = false;
          alert(error);
        },
      });
  }

  ngAfterViewInit() {
    this.tableContainer.nativeElement.addEventListener('scroll', () => {
      if (!this.loadingData && this.isNearBottom() && !this.finish) {
        this.loadingData = true;
        this.loadMoreData();
      }
    });
  }
  isNearBottom(): boolean {
    const container = this.tableContainer.nativeElement;
    return (
      container.scrollTop + container.clientHeight >=
      container.scrollHeight - 100
    );
  }

  loadMoreData() {
    const container = this.tableContainer.nativeElement;
    this.scroll = container.scrollHeight;
    this.params = new HttpParams({
      fromObject: {
        limit: 20,
        skip: this.list.data ? this.list.skip + this.list.limit : 0,
      },
    });

    this.getData();
  }
}
